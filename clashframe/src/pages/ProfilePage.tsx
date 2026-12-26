import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Award, Edit3, Flame, Save, Trophy, Video, X } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { ACHIEVEMENTS_CATALOG } from '../data/seedData';

export function ProfilePage() {
  const { profileId } = useParams();
  const { state, activeProfile, getProfile, updateProfile } = useArena();

  const profile = getProfile(profileId) ?? activeProfile;
  const isOwner = profile.id === activeProfile.id;

  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [bio, setBio] = useState(profile.bio);

  const clips = state.clips.filter((c) => c.ownerId === profile.id);
  const trophies = state.trophies.filter((t) => profile.trophies.includes(t.id));

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ displayName: displayName.trim() || profile.displayName, bio: bio.trim() });
    setEditing(false);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-8">
      {/* Cover Banner */}
      <div
        className="cf-cut border border-[#282A30] overflow-hidden"
        style={{ background: profile.bannerGradient }}
      >
        <div className="p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div
              className="w-20 h-20 sm:w-24 sm:h-24 cf-cut flex items-center justify-center font-display text-4xl text-[#090909] border-2 border-[#F5F5F5]/70 shrink-0"
              style={{ backgroundColor: profile.avatarTint }}
            >
              {profile.avatarInitials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 bg-[#090909]/80 border border-[#393C46] text-[#FF8A00]">
                  {profile.role}
                </span>
                {profile.winStreak >= 2 && (
                  <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 bg-[#FF5722]/20 text-[#FF8A00] flex items-center gap-1">
                    <Flame className="w-3 h-3" /> {profile.winStreak} Win Streak
                  </span>
                )}
              </div>
              <h1 className="font-display text-3xl sm:text-5xl text-[#F5F5F5] mt-2">
                {profile.displayName}
              </h1>
              <p className="font-mono-tech text-xs text-[#00D9FF]">@{profile.username}</p>
            </div>
          </div>

          {isOwner && !editing && (
            <button
              type="button"
              onClick={() => {
                setDisplayName(profile.displayName);
                setBio(profile.bio);
                setEditing(true);
              }}
              className="min-h-[42px] px-4 bg-[#090909]/80 border border-[#393C46] hover:border-[#00D9FF] text-xs font-mono-tech uppercase text-[#F5F5F5] inline-flex items-center gap-2 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" /> Edit Profile
            </button>
          )}
        </div>

        {/* Stat Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[#282A30] bg-[#090909]/75">
          {[
            { label: 'Community Points', value: profile.communityPoints.toLocaleString(), color: '#FF8A00' },
            { label: 'Tournament Wins', value: String(profile.wins), color: '#42FF87' },
            { label: 'Votes Received', value: profile.votesReceived.toLocaleString(), color: '#00D9FF' },
            { label: 'Events Entered', value: String(profile.competitionsEntered), color: '#F5F5F5' },
          ].map((stat) => (
            <div key={stat.label} className="p-4 border-r border-[#282A30] last:border-r-0">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#94979E]">{stat.label}</p>
              <p className="font-display text-2xl sm:text-3xl tabular-nums mt-0.5" style={{ color: stat.color }}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Inline Owner Editor */}
      {editing && (
        <form onSubmit={saveEdit} className="cf-cut bg-[#111214] border border-[#00D9FF] p-5 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <span className="font-mono-tech text-xs uppercase text-[#00D9FF]">Edit Public Profile</span>
            <button type="button" onClick={() => setEditing(false)} className="text-[#94979E] hover:text-[#F5F5F5] cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]"
          />
          <textarea
            rows={2}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5]"
          />
          <button
            type="submit"
            className="self-start min-h-[40px] px-4 bg-[#FF5722] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" /> Save Changes
          </button>
        </form>
      )}

      {/* Bio + Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="cf-cut-sm bg-[#111214] border border-[#282A30] p-5">
            <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#94979E] mb-2">Bio</h2>
            <p className="text-sm text-[#F5F5F5]/90 leading-relaxed">{profile.bio}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {Object.entries(profile.socials).map(([net, handle]) => (
                <span key={net} className="font-mono-tech text-[10.5px] px-2.5 py-1 bg-[#17181B] border border-[#282A30] text-[#94979E]">
                  {net}: <span className="text-[#F5F5F5]">{handle}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="cf-cut-sm bg-[#111214] border border-[#282A30] p-5">
            <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#94979E] mb-3 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#00D9FF]" /> Achievements ({profile.achievements.length}/{ACHIEVEMENTS_CATALOG.length})
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              {ACHIEVEMENTS_CATALOG.map((ach) => {
                const earned = profile.achievements.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    className={`p-3 border ${earned ? 'bg-[#17181B] border-[#FF8A00]/60' : 'bg-[#090909]/60 border-[#22242A] opacity-45'}`}
                  >
                    <p className="font-heading text-xs font-bold text-[#F5F5F5]">{ach.title}</p>
                    <p className="font-mono-tech text-[9.5px] uppercase text-[#94979E] mt-0.5">{ach.rarity}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Trophies */}
          {trophies.length > 0 && (
            <div className="cf-cut-sm bg-[#111214] border border-[#282A30] p-5">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#94979E] mb-3 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-[#FF8A00]" /> Engraved Trophies
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {trophies.map((t) => (
                  <Link
                    key={t.id}
                    to="/trophy-room"
                    className="p-3.5 bg-[#17181B] border border-[#FF8A00]/40 hover:border-[#FF5722] transition-colors"
                  >
                    <p className="font-mono-tech text-[10px] text-[#FF8A00]">{t.seasonLabel}</p>
                    <p className="font-heading text-sm font-bold text-[#F5F5F5] mt-0.5">{t.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Submitted Clips */}
          <div className="cf-cut-sm bg-[#111214] border border-[#282A30] p-5">
            <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#94979E] mb-3 flex items-center gap-1.5">
              <Video className="w-3.5 h-3.5 text-[#FF5722]" /> Submitted Clips ({clips.length})
            </h2>
            {clips.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {clips.map((c) => (
                  <div key={c.id} className="bg-[#17181B] border border-[#282A30] overflow-hidden">
                    <img src={c.posterUrl} alt={c.title} className="w-full aspect-video object-cover" />
                    <div className="p-3">
                      <p className="font-mono-tech text-[10px] text-[#00D9FF]">{c.category}</p>
                      <p className="font-heading text-sm font-bold text-[#F5F5F5] mt-0.5">{c.title}</p>
                      <p className="font-mono-tech text-[10.5px] text-[#94979E] mt-1 tabular-nums">
                        {c.totalVotesReceived.toLocaleString()} votes
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#94979E] py-4">No clips submitted yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
