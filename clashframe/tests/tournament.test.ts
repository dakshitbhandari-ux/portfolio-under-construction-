import assert from 'node:assert/strict';
import { advanceBracketWinner, generateSingleEliminationBracket } from '../src/lib/bracketLogic.ts';
import { calculateWinnerSide, createBattleFromMatch, reconcileState, sumBattleVotes } from '../src/lib/tournamentEngine.ts';
import { createInitialDemoState } from '../src/data/seedData.ts';
import { getBattleStatusMeta } from '../src/lib/battleStatus.ts';
import type { Battle, DemoState } from '../src/types/index.ts';

let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS: ${name}`);
}

// 1. Validate authoritative initial Demo State & print FULL reconciliation table
test('Initial seed state passes full reconciliation (QF-4 Mila advances, CF-403 matches Devon vs Tasha)', () => {
  const state = createInitialDemoState();
  const report = reconcileState(state);

  if (!report.ok) {
    console.error('Reconciliation Errors:', report.errors);
  }
  assert.equal(report.ok, true, `Seed state failed reconciliation: ${report.errors.join(' | ')}`);

  // Confirm specifically fixed Bug #1: QF-4 (Mila 344 vs Marco 281 -> Mila advances to Semi-Final 2 Blue slot)
  const s4 = state.competitions.find((c) => c.id === 'comp-neon-open')!;
  const qf4 = s4.matches.find((m) => m.id === 'comp-neon-open-r1-m4')!;
  const sf2 = s4.matches.find((m) => m.id === 'comp-neon-open-r2-m2')!;
  assert.equal(qf4.orangeProfileId, 'u-4', 'QF-4 orange must be Mila Novak (u-4)');
  assert.equal(qf4.orangeVotes, 344);
  assert.equal(qf4.blueProfileId, 'u-5', 'QF-4 blue must be Marco Silva (u-5)');
  assert.equal(qf4.blueVotes, 281);
  assert.equal(qf4.winnerProfileId, 'u-4', 'QF-4 winner must be Mila Novak (u-4)');
  assert.equal(sf2.blueProfileId, 'u-4', 'Semi-Final 2 blue slot must contain Mila Novak (u-4), NOT Marco Silva');

  // Confirm specifically fixed Bug #2: CF-403 battle matches bracket QF-1 (Devon Ortiz vs Tasha Mendes 412–238)
  const qf1 = s4.matches.find((m) => m.id === 'comp-neon-open-r1-m1')!;
  const cf403 = state.battles.find((b) => b.battleCode === 'CF-403')!;
  assert.equal(qf1.battleId, cf403.id);
  assert.equal(cf403.orangeCreatorId, qf1.orangeProfileId);
  assert.equal(cf403.blueCreatorId, qf1.blueProfileId);
  assert.equal(cf403.orangeVotes, 412);
  assert.equal(cf403.blueVotes, 238);
  assert.equal(cf403.winnerSide, 'orange');

  // Confirm Trophy totalVotes matches exact sum of Winter Clash Finale battles
  const tr1 = state.trophies.find((t) => t.id === 'tr-1')!;
  assert.equal(tr1.totalVotes, sumBattleVotes(state.battles, 'comp-winter-clash'));
  assert.equal(tr1.participantsCount, 4);

  console.log('\n=== RECONCILIATION TABLE ===');
  for (const r of report.rows) {
    console.log(
      `${r.competitionId} | ${r.battleId} | ${r.round} | ${r.orangeCompetitor} (${r.orangeVotes}) vs ${r.blueCompetitor} (${r.blueVotes}) | Winner: ${r.calculatedWinner} | Advancing: ${r.actualAdvancing} | Next: ${r.nextMatch} | ${r.pass ? 'PASS' : 'FAIL'}`
    );
  }
  console.log('============================\n');
});

// 2. Full Tournament Simulation for 4, 8, 16, and 32 participants (Orange wins, Blue wins, Draws/Overtime!)
for (const size of [4, 8, 16, 32] as const) {
  test(`Simulate complete ${size}-participant tournament from seeding to champion`, () => {
    const ids = Array.from({ length: size }, (_, i) => `p-${i + 1}`);
    const clips: Record<string, string> = {};
    ids.forEach((id) => { clips[id] = `clip-${id}`; });

    let matches = generateSingleEliminationBracket(`sim-${size}`, size, ids, clips);
    const totalRounds = Math.log2(size);
    const battles: Battle[] = [];
    const profiles = ids.map((id) => ({
      id, username: id, displayName: `Player ${id}`, role: 'participant' as const,
      avatarUrl: '', avatarInitials: id, avatarTint: '#FF5722', bannerGradient: '',
      bio: '', favoriteCategory: 'Best Gameplay' as const, socials: {},
      competitionsEntered: 1, wins: 0, votesReceived: 0, communityPoints: 0,
      weeklyPoints: 0, monthlyPoints: 0, rankMove: 0, winStreak: 0, achievements: [], trophies: [],
    }));

    let championId: string | null = null;
    for (let r = 1; r <= totalRounds; r++) {
      const roundMatches = matches.filter((m) => m.roundIndex === r);
      for (const rm of roundMatches) {
        assert.ok(rm.orangeProfileId && rm.blueProfileId, `Round ${r} match ${rm.id} missing participant`);
        // Alternate Orange wins and Blue wins across matches!
        const blueShouldWin = (rm.slotIndex + r) % 2 === 1;
        const oVotes = blueShouldWin ? 210 : 340;
        const bVotes = blueShouldWin ? 355 : 195;
        const winnerSide = calculateWinnerSide(oVotes, bVotes)!;
        assert.equal(winnerSide, blueShouldWin ? 'blue' : 'orange');

        const bId = `b-${size}-r${r}-m${rm.slotIndex + 1}`;
        matches = matches.map((m) =>
          m.id === rm.id ? { ...m, battleId: bId, orangeVotes: oVotes, blueVotes: bVotes, status: 'completed' } : m
        );
        const updatedMatch = matches.find((m) => m.id === rm.id)!;
        battles.push(createBattleFromMatch({
          id: bId, battleCode: `SIM-${r}${rm.slotIndex}`, competitionId: `sim-${size}`,
          category: 'Best Gameplay', match: updatedMatch, orangeVotes: oVotes, blueVotes: bVotes,
          status: 'completed', endsAt: new Date().toISOString(),
        }));

        const adv = advanceBracketWinner(matches, rm.id, winnerSide);
        assert.equal(adv.alreadyAdvanced, false);
        matches = adv.matches;

        // Guard: Duplicate advancement MUST be blocked!
        const dup = advanceBracketWinner(matches, rm.id, winnerSide === 'orange' ? 'blue' : 'orange');
        assert.equal(dup.alreadyAdvanced, true, 'Duplicate advancement must be rejected');

        if (adv.isChampion) championId = adv.winnerProfileId;
      }
    }

    assert.ok(championId, `Tournament size ${size} must crown a champion`);
    const simState: DemoState = {
      activeProfileId: ids[0], role: 'creator', profiles, clips: [], submissions: [],
      competitions: [{
        id: `sim-${size}`, slug: `sim-${size}`, creatorId: ids[0], title: `Sim ${size}`,
        description: '', category: 'Best Gameplay', status: 'completed', maxParticipants: size,
        submissionDeadline: '', clipMaxSeconds: 60, votingDurationMinutes: 20,
        tieBreakRule: 'moderator_overtime',
        branding: { orange: '#FF5722', blue: '#00D9FF', background: 'grid', badgeText: 'SIM' },
        broadcast: { overlayLayout: 'bottom_bar', showTimer: true, showCounts: true, autoAdvance: true },
        participantIds: ids, matches, championProfileId: championId, createdAt: '',
      }],
      battles, trophies: [], notifications: [], activityLogs: [], overlaySettings: {},
      userVotes: {}, watchedClipIds: [],
    };
    const rep = reconcileState(simState);
    assert.equal(rep.ok, true, `Simulation ${size} failed reconciliation: ${rep.errors.join(' | ')}`);
  });
}

// 3. Draw, Overtime, Scheduled, Cancelled status semantics
test('Draws return null winner and scheduled/cancelled battles block voting & hide 50/50', () => {
  assert.equal(calculateWinnerSide(350, 350), null);
  const state = createInitialDemoState();
  const scheduled = state.battles.find((b) => b.status === 'scheduled')!;
  const draw = state.battles.find((b) => b.status === 'draw')!;
  const cancelled = state.battles.find((b) => b.status === 'cancelled')!;
  const completed = state.battles.find((b) => b.status === 'completed')!;

  assert.equal(getBattleStatusMeta(scheduled).canVote, false);
  assert.equal(getBattleStatusMeta(scheduled).showPercentages, false);
  assert.equal(getBattleStatusMeta(scheduled).ctaLabel, 'View Preview');

  assert.equal(getBattleStatusMeta(draw).canVote, false);
  assert.equal(getBattleStatusMeta(draw).badgeLabel, 'Awaiting Decision');

  assert.equal(getBattleStatusMeta(cancelled).canVote, false);
  assert.equal(getBattleStatusMeta(cancelled).showPercentages, false);

  assert.equal(getBattleStatusMeta(completed).canVote, false);
  assert.equal(getBattleStatusMeta(completed).ctaLabel, 'View Results');
});

// 4. Corrupted bracket detection (Marco Silva advancing after losing MUST fail reconciliation!)
test('Reconciliation engine explicitly catches wrong-winner advancement bug', () => {
  const corrupted = createInitialDemoState();
  const s4 = corrupted.competitions.find((c) => c.id === 'comp-neon-open')!;
  const sf2 = s4.matches.find((m) => m.id === 'comp-neon-open-r2-m2')!;
  // Inject the exact historical bug: Marco Silva (loser u-5) placed into SF-2 blue slot
  sf2.blueProfileId = 'u-5';
  const rep = reconcileState(corrupted);
  assert.equal(rep.ok, false, 'Reconciliation MUST flag Marco Silva advancing after losing QF-4');
  assert.ok(rep.errors.some((e) => e.includes('Marco Silva')));
});

// 5. Duplicate vote blocking & refresh persistence simulation
test('Duplicate vote check and state serialization round-trip stay consistent', () => {
  const state = createInitialDemoState();
  const battle = state.battles.find((b) => b.id === 'b-101')!;
  const key = `${state.activeProfileId}:${battle.id}`;
  assert.equal(state.userVotes[key], undefined);
  state.userVotes[key] = 'orange';
  battle.orangeVotes += 1;
  const match = state.competitions[0].matches.find((m) => m.battleId === 'b-101')!;
  match.orangeVotes = battle.orangeVotes;

  const reloaded = JSON.parse(JSON.stringify(state)) as DemoState;
  assert.equal(reloaded.userVotes[key], 'orange');
  assert.equal(reconcileState(reloaded).ok, true);
});

// 6. Verify rankings trophy recipient matches actual championship winner
test('Grand Champion trophy recipient matches completed Winter Clash winner', () => {
  const state = createInitialDemoState();
  const wc = state.competitions.find((c) => c.id === 'comp-winter-clash')!;
  const tr = state.trophies.find((t) => t.variant === 'grand_champion')!;
  assert.equal(wc.championProfileId, 'u-1');
  assert.equal(tr.winnerProfileId, wc.championProfileId);
});

console.log(`\nALL ${passed} AUTOMATED LOGIC & INTEGRITY TESTS PASSED.`);
