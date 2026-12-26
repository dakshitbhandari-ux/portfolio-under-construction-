import { useEffect, useRef, useState } from 'react';
import { Captions, Maximize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type { BattleSide, Clip } from '../types';

interface BattleVideoPlayerProps {
  clip: Clip;
  side: BattleSide;
  activeSide: BattleSide | null;
  onActivate: (side: BattleSide) => void;
  cinemaMode?: boolean;
}

export function BattleVideoPlayer({
  clip,
  side,
  activeSide,
  onActivate,
  cinemaMode = false,
}: BattleVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(clip.durationSeconds || 8);

  const accent = side === 'orange' ? '#FF5722' : '#00D9FF';

  // Automatic pause when the opposing side begins playback
  useEffect(() => {
    if (activeSide && activeSide !== side && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
      setPlaying(false);
    }
  }, [activeSide, side]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !vid.textTracks[0]) return;
    vid.textTracks[0].mode = captionsOn ? 'showing' : 'hidden';
  }, [captionsOn]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      onActivate(side);
      vid.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  const replay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    onActivate(side);
    vid.play().then(() => setPlaying(true)).catch(() => {});
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !muted;
    setMuted(!muted);
  };

  const goFullscreen = () => {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  const onSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vid = videoRef.current;
    if (!vid) return;
    const pct = Number(e.target.value);
    vid.currentTime = (pct / 100) * (vid.duration || duration);
    setProgress(pct);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    } else if (e.key.toLowerCase() === 'm') {
      toggleMute();
    } else if (e.key.toLowerCase() === 'f') {
      goFullscreen();
    }
  };

  return (
    <div
      ref={wrapRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={`group relative bg-[#090909] overflow-hidden border focus:outline-none focus:ring-2 ${
        side === 'orange' ? 'focus:ring-[#FF5722]/70' : 'focus:ring-[#00D9FF]/70'
      }`}
      style={{ borderColor: playing ? accent : '#282A30' }}
      aria-label={`${side.toUpperCase()} team clip player: ${clip.title}`}
    >
      <div className={`relative w-full ${cinemaMode ? 'aspect-[21/10]' : 'aspect-video'} bg-black`}>
        <video
          ref={videoRef}
          src={clip.videoUrl}
          poster={clip.posterUrl}
          muted={muted}
          playsInline
          loop
          preload="metadata"
          onLoadedMetadata={(e) => {
            if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration > 0) setProgress((v.currentTime / v.duration) * 100);
          }}
          onClick={togglePlay}
          className="w-full h-full object-cover cursor-pointer"
        >
          {clip.captionsUrl && (
            <track src={clip.captionsUrl} kind="captions" srcLang="en" label="English" default={captionsOn} />
          )}
        </video>

        {/* Top broadcast corner tag */}
        <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
          <span
            className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] px-2 py-0.5 uppercase text-[#090909]"
            style={{ backgroundColor: accent }}
          >
            {side === 'orange' ? 'TEAM ORANGE' : 'TEAM BLUE'}
          </span>
          <span className="font-mono-tech text-[10px] px-2 py-0.5 bg-[#090909]/80 text-[#F5F5F5] border border-[#282A30]">
            {clip.category}
          </span>
        </div>

        {/* Center play overlay when paused */}
        {!playing && (
          <button
            type="button"
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/35 hover:bg-black/20 transition-colors cursor-pointer"
            aria-label={`Play ${clip.title}`}
          >
            <span
              className="w-16 h-16 flex items-center justify-center cf-cut-sm border-2 transition-transform group-hover:scale-105 bg-[#090909]/80"
              style={{ borderColor: accent }}
            >
              <Play className="w-6 h-6 ml-0.5" style={{ color: accent }} fill={accent} />
            </span>
          </button>
        )}
      </div>

      {/* Custom Broadcast Control Bar */}
      <div className="bg-[#111214] border-t border-[#282A30] px-3 py-2.5 flex flex-col gap-2">
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={progress}
          onChange={onSeek}
          aria-label="Seek clip playback"
          className="w-full h-1.5 cursor-pointer accent-[#FF5722]"
          style={{ accentColor: accent }}
        />
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={togglePlay}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#F5F5F5] hover:bg-[#1E2026] transition-colors cursor-pointer"
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={replay}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#94979E] hover:text-[#F5F5F5] hover:bg-[#1E2026] transition-colors cursor-pointer"
              aria-label="Replay clip"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#94979E] hover:text-[#F5F5F5] hover:bg-[#1E2026] transition-colors cursor-pointer"
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <span className="font-mono-tech text-[11px] text-[#94979E] tabular-nums ml-1">
              {Math.round((progress / 100) * duration)}s / {Math.round(duration)}s
            </span>
          </div>
          <div className="flex items-center gap-1">
            {clip.captionsUrl && (
              <button
                type="button"
                onClick={() => setCaptionsOn((v) => !v)}
                className={`min-w-[36px] min-h-[36px] flex items-center justify-center transition-colors cursor-pointer ${
                  captionsOn ? 'text-[#00D9FF] bg-[#00D9FF]/10' : 'text-[#94979E] hover:text-[#F5F5F5]'
                }`}
                aria-label="Toggle captions"
                aria-pressed={captionsOn}
              >
                <Captions className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={goFullscreen}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#94979E] hover:text-[#F5F5F5] hover:bg-[#1E2026] transition-colors cursor-pointer"
              aria-label="Toggle fullscreen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
