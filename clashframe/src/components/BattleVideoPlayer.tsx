import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Captions,
  CheckCircle2,
  Loader2,
  Maximize2,
  Pause,
  PictureInPicture2,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { BattleSide, Clip } from '../types';

interface BattleVideoPlayerProps {
  clip: Clip;
  side: BattleSide;
  activeSide: BattleSide | null;
  watched?: boolean;
  onActivate: (side: BattleSide) => void;
  onWatched?: (clipId: string) => void;
  cinemaMode?: boolean;
}

const SPEEDS = [0.5, 1, 1.5, 2];

export function BattleVideoPlayer({
  clip,
  side,
  activeSide,
  watched = false,
  onActivate,
  onWatched,
  cinemaMode = false,
}: BattleVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [errored, setErrored] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.8);
  const [speedIdx, setSpeedIdx] = useState(1);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(clip.durationSeconds || 9);

  const accent = side === 'orange' ? '#FF5722' : '#00D9FF';
  const supportsPip = typeof document !== 'undefined' && 'pictureInPictureEnabled' in document;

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

  useEffect(() => {
    setErrored(false);
    setPlaying(false);
    setProgress(0);
  }, [clip.videoUrl]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      setErrored(false);
      onActivate(side);
      vid.play().then(() => {
        setPlaying(true);
        onWatched?.(clip.id);
      }).catch(() => {
        setPlaying(false);
        setErrored(true);
      });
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
    vid.play().then(() => {
      setPlaying(true);
      onWatched?.(clip.id);
    }).catch(() => setErrored(true));
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !muted;
    vid.muted = nextMuted;
    setMuted(nextMuted);
  };

  const onVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    setVolume(v);
    if (videoRef.current) {
      videoRef.current.volume = v;
      videoRef.current.muted = v === 0;
      setMuted(v === 0);
    }
  };

  const cycleSpeed = () => {
    const next = (speedIdx + 1) % SPEEDS.length;
    setSpeedIdx(next);
    if (videoRef.current) videoRef.current.playbackRate = SPEEDS[next];
  };

  const togglePip = () => {
    const vid = videoRef.current;
    if (!vid || !supportsPip) return;
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture?.().catch(() => {});
    } else {
      vid.requestPictureInPicture?.().catch(() => {});
    }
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
    const tag = (e.target as HTMLElement).tagName.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    } else if (e.key.toLowerCase() === 'm') {
      toggleMute();
    } else if (e.key.toLowerCase() === 'f') {
      goFullscreen();
    }
  };

  const retryLoad = () => {
    setErrored(false);
    const vid = videoRef.current;
    if (vid) {
      vid.load();
      togglePlay();
    }
  };

  return (
    <div
      ref={wrapRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="group relative bg-[#090909] overflow-hidden border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-[#00D9FF]"
      style={{ borderColor: playing ? accent : '#282A30' }}
      aria-label={`Team ${side === 'orange' ? 'Orange' : 'Blue'} clip player: ${clip.title}`}
    >
      <div className={`relative w-full ${cinemaMode ? 'aspect-video xl:aspect-[16/9]' : 'aspect-video'} bg-black`}>
        <video
          ref={videoRef}
          src={clip.videoUrl}
          poster={clip.posterUrl}
          muted={muted}
          playsInline
          loop
          preload="metadata"
          onWaiting={() => setBuffering(true)}
          onPlaying={() => setBuffering(false)}
          onCanPlay={() => setBuffering(false)}
          onError={() => {
            setBuffering(false);
            setErrored(true);
            setPlaying(false);
          }}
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

        {/* Top broadcast corner tags */}
        <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-mono-tech text-xs font-bold tracking-[0.1em] px-2.5 py-0.5 uppercase text-[#090909]"
              style={{ backgroundColor: accent }}
            >
              Team {side === 'orange' ? 'Orange' : 'Blue'}
            </span>
            <span className="font-mono-tech text-xs px-2 py-0.5 bg-[#090909]/85 text-[#F5F5F5] border border-[#3F434F]">
              {clip.category}
            </span>
          </div>
          {watched && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#090909]/85 border border-[#42FF87]/60 text-[#42FF87] font-mono-tech text-xs">
              <CheckCircle2 className="w-3.5 h-3.5" /> Watched
            </span>
          )}
        </div>

        {/* Buffering State */}
        {buffering && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40">
            <Loader2 className="w-10 h-10 animate-spin" style={{ color: accent }} />
          </div>
        )}

        {/* Error & Retry State */}
        {errored && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/80 px-4 text-center">
            <AlertTriangle className="w-8 h-8 text-[#FF4655]" />
            <p className="text-sm text-[#F5F5F5]">Unable to play this clip right now.</p>
            <button
              type="button"
              onClick={retryLoad}
              className="min-h-[40px] px-4 bg-[#FF5722] text-[#090909] font-heading text-sm font-bold uppercase cursor-pointer"
            >
              Retry Playback
            </button>
          </div>
        )}

        {/* Center Play Overlay */}
        {!playing && !errored && (
          <button
            type="button"
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/28 hover:bg-black/14 transition-colors cursor-pointer"
            aria-label={`Play ${clip.title}`}
          >
            <span
              className="w-16 h-16 flex items-center justify-center cf-cut-sm border-2 transition-transform group-hover:scale-105 bg-[#090909]/85"
              style={{ borderColor: accent }}
            >
              <Play className="w-7 h-7 ml-0.5" style={{ color: accent }} fill={accent} />
            </span>
          </button>
        )}
      </div>

      {/* Broadcast Control Bar */}
      <div className="bg-[#111214] border-t border-[#282A30] px-3 py-2.5 flex flex-col gap-2">
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={progress}
          onChange={onSeek}
          aria-label="Seek clip playback"
          className="w-full h-1.5 cursor-pointer"
          style={{ accentColor: accent }}
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={togglePlay}
              className="min-w-[38px] min-h-[38px] flex items-center justify-center text-[#F5F5F5] hover:bg-[#1E2026] transition-colors cursor-pointer"
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={replay}
              className="min-w-[38px] min-h-[38px] flex items-center justify-center text-[#B2B6C0] hover:text-[#F5F5F5] hover:bg-[#1E2026] transition-colors cursor-pointer"
              aria-label="Replay clip"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="min-w-[38px] min-h-[38px] flex items-center justify-center text-[#B2B6C0] hover:text-[#F5F5F5] hover:bg-[#1E2026] transition-colors cursor-pointer"
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={onVolumeChange}
              aria-label="Volume"
              className="hidden sm:block w-16 h-1 cursor-pointer"
              style={{ accentColor: accent }}
            />
            <span className="font-mono-tech text-xs text-[#B2B6C0] tabular-nums ml-1">
              {Math.round((progress / 100) * duration)}s / {Math.round(duration)}s
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={cycleSpeed}
              className="min-h-[34px] px-2 font-mono-tech text-xs text-[#F5F5F5] border border-[#282A30] hover:border-[#3F434F] cursor-pointer"
              aria-label={`Playback speed ${SPEEDS[speedIdx]}x`}
            >
              {SPEEDS[speedIdx]}×
            </button>
            {clip.captionsUrl && (
              <button
                type="button"
                onClick={() => setCaptionsOn((v) => !v)}
                className={`min-w-[36px] min-h-[36px] flex items-center justify-center transition-colors cursor-pointer ${
                  captionsOn ? 'text-[#00D9FF] bg-[#00D9FF]/12' : 'text-[#B2B6C0] hover:text-[#F5F5F5]'
                }`}
                aria-label="Toggle captions"
                aria-pressed={captionsOn}
              >
                <Captions className="w-4 h-4" />
              </button>
            )}
            {supportsPip && (
              <button
                type="button"
                onClick={togglePip}
                className="hidden sm:flex min-w-[36px] min-h-[36px] items-center justify-center text-[#B2B6C0] hover:text-[#F5F5F5] hover:bg-[#1E2026] transition-colors cursor-pointer"
                aria-label="Picture in picture"
              >
                <PictureInPicture2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={goFullscreen}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#B2B6C0] hover:text-[#F5F5F5] hover:bg-[#1E2026] transition-colors cursor-pointer"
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
