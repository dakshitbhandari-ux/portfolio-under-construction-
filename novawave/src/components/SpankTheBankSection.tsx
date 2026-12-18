import React, { useState } from 'react';
import { Building2, CheckCircle2, KeyRound, Lock, ShieldCheck, Sparkles, Unlock } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const SpankTheBankSection: React.FC = () => {
  const { adjustDemoPoints, pushToast, user } = usePlatform();
  const [vaultPool, setVaultPool] = useState(19500);
  const [selectedPins, setSelectedPins] = useState<number[]>([3, 7, 1]);
  const [attempts, setAttempts] = useState(0);
  const [vaultStatus, setVaultStatus] = useState<'locked' | 'cracked'>('locked');
  const [recentBreaks, setRecentBreaks] = useState([
    { id: 'vb-1', user: 'milo99', level: 'Vault Tier II', reward: '+1,200 pts', date: 'Dec 16, 2026' },
    { id: 'vb-2', user: 'dax_fps', level: 'Vault Tier I', reward: '+650 pts', date: 'Dec 14, 2026' },
    { id: 'vb-3', user: 'tasha.gg', level: 'Vault Tier III', reward: '+2,500 pts', date: 'Dec 11, 2026' },
  ]);

  const cyclePin = (slot: number) => {
    setSelectedPins((prev) => prev.map((v, i) => (i === slot ? (v % 9) + 1 : v)));
  };

  const handleAttemptCrack = () => {
    setAttempts((a) => a + 1);
    const success = Math.random() < 0.48;
    if (success) {
      setVaultStatus('cracked');
      const bonusPts = 750;
      adjustDemoPoints(bonusPts, 'Spank the Bank Demo Vault Cracked');
      setRecentBreaks((prev) => [
        {
          id: `vb-${Date.now()}`,
          user: user.username,
          level: `Combo ${selectedPins.join('-')}`,
          reward: `+${bonusPts} Demo Pts`,
          date: 'Just now',
        },
        ...prev.slice(0, 5),
      ]);
      pushToast('success', 'Vault Cracked! (+750 Demo Pts)', 'Simulated Spank the Bank bonus added to your balance.');
      window.setTimeout(() => setVaultStatus('locked'), 2200);
    } else {
      setVaultPool((p) => p + 125);
      pushToast('info', 'Vault Held! (+$125 Added to Demo Pool)', 'Missed the combo — fictional community vault grew by +$125.');
    }
  };

  return (
    <section className="px-4 py-6 sm:px-6 lg:px-7">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="nw-bokeh-bg rounded-[20px] border border-[#29436a] bg-[#060c1a] px-6 py-8 text-center">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#0099ff]">
            LIVESTREAM PRIZES · PROGRESSIVE VAULT
          </p>
          <p className="nw-outlined-green mt-2 text-5xl leading-none sm:text-6xl">
            ${vaultPool.toLocaleString()}
          </p>
          <h1 className="mt-2 font-display text-xl font-extrabold italic uppercase text-white sm:text-2xl">
            SPANK THE BANK
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-xs text-[#a1abbc] sm:text-sm">
            Every missed community crack rolls directly into the progressive pool. Dial in your
            3-digit sequence below to test the vault.
          </p>
        </div>

        {/* Interactive Vault Simulator + Tier Progress */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="nw-card p-6 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-[#0099ff]" />
                <h2 className="font-display text-lg font-bold text-white">
                  Interactive 3-Dial Vault Simulator
                </h2>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[10px] font-bold ${
                  vaultStatus === 'cracked'
                    ? 'border border-[#2e8545] bg-[#37ff00]/15 text-[#37ff00]'
                    : 'border border-[#29436a] bg-[#0c1930] text-[#68c0fc]'
                }`}
              >
                {vaultStatus === 'cracked' ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                {vaultStatus === 'cracked' ? 'VAULT OPEN!' : 'LOCKED'}
              </span>
            </div>

            <p className="mt-2 text-xs text-[#8a96ab]">
              Click any dial to set your 3-digit sequence, then press Crack Vault (free demo simulation).
            </p>

            {/* 3 Dials */}
            <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
              {selectedPins.map((pin, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => cyclePin(idx)}
                  className="nw-inset group flex flex-col items-center justify-center py-6 transition hover:border-[#1583fa]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#8a96ab]">
                    Dial 0{idx + 1}
                  </span>
                  <span className="mt-1 font-mono text-4xl font-extrabold text-white transition group-hover:text-[#68c0fc]">
                    {pin}
                  </span>
                  <span className="mt-1 text-[10px] text-[#0099ff]">Tap to cycle</span>
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#8a96ab]">
                Session attempts: <strong className="text-white">{attempts}</strong>
              </span>
              <button
                type="button"
                onClick={handleAttemptCrack}
                className="nw-btn-primary inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm"
              >
                <KeyRound className="h-4 w-4" />
                Crack the Vault
              </button>
            </div>
          </div>

          <div className="nw-card p-6 lg:col-span-5">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-white">
              <Sparkles className="h-4 w-4 text-[#37ff00]" />
              Recent Vault Breaks
            </h2>
            <div className="mt-4 space-y-2.5">
              {recentBreaks.map((item) => (
                <div key={item.id} className="nw-inset flex items-center justify-between px-3.5 py-2.5 text-xs">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#37ff00]" />
                    <div>
                      <p className="font-bold text-white">{item.user}</p>
                      <p className="text-[11px] text-[#8a96ab]">
                        {item.level} · {item.date}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-[#37ff00]">{item.reward}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#29436a]/70 bg-[#050a16] p-3 text-[11px] text-[#8a96ab]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0099ff]" />
              <span>All Spank the Bank values are fictional community demo points — zero real currency.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
