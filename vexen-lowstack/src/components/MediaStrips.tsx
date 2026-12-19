import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Radio, Youtube } from 'lucide-react';
import {
  KICK_CLIPS,
  YOUTUBE_HIGHLIGHTS,
  type VideoHighlight,
} from '../data/mockData';
import { SectionHeader } from './SectionHeader';

interface MediaStripsProps {
  onWatchVideo: (video: VideoHighlight) => void;
  onNotify: (msg: string) => void;
}

export function MediaStrips({ onWatchVideo, onNotify }: MediaStripsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <div className="space-y-20">
      {/* YouTube Highlights Carousel */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <SectionHeader
            icon={<Youtube className="w-5 h-5" />}
            title="LATEST YOUTUBE VIDEOS"
          />

          <div className="flex items-center gap-2 -mt-6 sm:-mt-7">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Scroll videos left"
              className="w-10 h-10 rounded-lg bg-[#0a0a0a]/90 border border-white/12 hover:border-[#7c3aed] flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Scroll videos right"
              className="w-10 h-10 rounded-lg bg-[#0a0a0a]/90 border border-white/12 hover:border-[#7c3aed] flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onNotify('YouTube channel link opened (portfolio preview).')}
              className="ml-1 px-4 py-2.5 rounded-lg bg-[#240037] hover:bg-[#350052] border border-[#7c3aed]/45 text-white text-[12.5px] font-bold uppercase tracking-[0.08em] cursor-pointer"
            >
              FOLLOW HERE
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory hide-scrollbar"
        >
          {YOUTUBE_HIGHLIGHTS.map((video) => (
            <button
              key={video.id}
              type="button"
              onClick={() => onWatchVideo(video)}
              className="ls-card group shrink-0 w-[300px] sm:w-[345px] text-left snap-start cursor-pointer hover:-translate-y-0.5"
            >
              <div className="relative aspect-video overflow-hidden bg-black">
                <img
                  src={video.image}
                  alt={video.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-[#7c3aed]/90 group-hover:bg-[#8c0a52] flex items-center justify-center text-white shadow-[0_0_24px_rgba(124,58,237,0.65)] transition-colors">
                    <Play className="w-5 h-5 fill-white ml-0.5" />
                  </span>
                </div>
                <span className="absolute bottom-2.5 left-3 px-2 py-0.5 rounded bg-black/75 text-[11px] font-semibold text-white/85">
                  {video.views}
                </span>
                <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-black/80 text-[11px] font-bold tabular-nums text-white">
                  {video.duration}
                </span>
              </div>

              <div className="ls-card-band-violet p-4">
                <h3 className="font-display text-[21px] leading-[1.08] text-white tracking-[0.04em] line-clamp-2">
                  {video.title}
                </h3>
                <p className="text-xs text-white/55 mt-1.5">{video.published}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Kick Clips Strip */}
      <section>
        <SectionHeader
          icon={<Radio className="w-5 h-5" />}
          title="RECENT STREAM CLIPS"
          actionLabel="FOLLOW HERE"
          onAction={() => onNotify('Live stream channel preview opened.')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KICK_CLIPS.map((clip) => (
            <button
              key={clip.id}
              type="button"
              onClick={() => onWatchVideo(clip)}
              className="ls-card group text-left cursor-pointer hover:-translate-y-0.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <img
                  src={clip.image}
                  alt={clip.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/75 border border-[#09ae28]/45 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#4ade80]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#09ae28]" />
                  CLIP
                </span>
                <span className="absolute bottom-2 right-2.5 px-2 py-0.5 rounded bg-black/80 text-[11px] font-bold tabular-nums text-white">
                  {clip.duration}
                </span>
              </div>

              <div className="ls-card-band-magenta p-3.5">
                <h3 className="font-display text-[19px] leading-[1.1] text-white tracking-[0.04em] line-clamp-2">
                  {clip.title}
                </h3>
                <div className="flex items-center justify-between text-[11.5px] text-white/60 mt-2">
                  <span>{clip.views}</span>
                  <span>{clip.published}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
