import { useState } from 'react';
import type { Profile } from '../types';

interface AvatarProps {
  profile: Pick<Profile, 'displayName' | 'avatarUrl' | 'avatarInitials' | 'avatarTint'> | undefined;
  sizeClass?: string;
  className?: string;
}

export function Avatar({ profile, sizeClass = 'w-10 h-10', className = '' }: AvatarProps) {
  const [failed, setFailed] = useState(false);

  if (!profile) {
    return (
      <span
        className={`${sizeClass} shrink-0 flex items-center justify-center bg-[#1C1F26] border border-[#393C46] font-mono-tech text-xs text-[#9FA4B0] cf-cut-sm ${className}`}
      >
        ?
      </span>
    );
  }

  if (failed || !profile.avatarUrl) {
    return (
      <span
        className={`${sizeClass} shrink-0 flex items-center justify-center font-heading text-xs font-bold text-[#090909] cf-cut-sm ${className}`}
        style={{ backgroundColor: profile.avatarTint }}
        aria-label={profile.displayName}
      >
        {profile.avatarInitials}
      </span>
    );
  }

  return (
    <img
      src={profile.avatarUrl}
      alt={profile.displayName}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${sizeClass} shrink-0 object-cover border border-[#393C46] cf-cut-sm bg-[#111214] ${className}`}
    />
  );
}
