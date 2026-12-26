import { useState } from 'react';
import { Upload, X } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { CLIP_CATEGORIES } from '../data/seedData';
import { validateVideoFile, validateVideoUrl } from '../lib/validation';
import type { ClipCategory } from '../types';

interface SubmitClipModalProps {
  open: boolean;
  defaultCompetitionId?: string;
  onClose: () => void;
}

export function SubmitClipModal({ open, defaultCompetitionId, onClose }: SubmitClipModalProps) {
  const { state, activeProfile, submitClip, pushToast } = useArena();
  const [competitionId, setCompetitionId] = useState(
    defaultCompetitionId ?? state.competitions.find((c) => c.status !== 'completed')?.id ?? state.competitions[0]?.id ?? ''
  );
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ClipCategory>('Best Gameplay');
  const [videoUrl, setVideoUrl] = useState('./media/clip-orange-1.mp4');
  const [attribution, setAttribution] = useState(`@${activeProfile.username}`);
  const [rightsConfirmed, setRightsConfirmed] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = validateVideoFile(file);
    if (!res.ok) {
      setError(res.error ?? 'Invalid video file.');
      return;
    }
    setError('');
    setVideoUrl('./media/clip-blue-1.mp4');
    pushToast('blue', 'Demo Upload Validated', `${file.name} passed format & 50 MB checks (using local sample stream in Demo Mode).`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Clip title is required.');
      return;
    }
    if (!rightsConfirmed) {
      setError('Please confirm content rights before submitting.');
      return;
    }
    const urlCheck = validateVideoUrl(videoUrl);
    if (!urlCheck.ok || !urlCheck.normalized) {
      setError(urlCheck.error ?? 'Invalid video URL.');
      return;
    }
    setError('');
    submitClip({
      competitionId: competitionId || state.competitions[0].id,
      title: title.trim(),
      description: description.trim() || 'Community clip submission queued for review.',
      category,
      videoUrl: urlCheck.normalized,
      posterUrl: urlCheck.normalized.includes('blue') ? './media/clip-blue-1.jpg' : './media/clip-orange-1.jpg',
      attribution: attribution.trim() || `@${activeProfile.username}`,
      rightsConfirmed: true,
    });
    setTitle('');
    setDescription('');
    setRightsConfirmed(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Submit Clip to Tournament"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[560px] cf-cut bg-[#111214] border border-[#393C46] p-6 max-h-[90vh] overflow-y-auto flex flex-col gap-4"
      >
        <div className="flex items-start justify-between pb-3 border-b border-[#282A30]">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#00D9FF]">
              Clip Submission
            </p>
            <h2 className="font-display text-2xl text-[#F5F5F5] mt-1">Enter The Arena</h2>
          </div>
          <button type="button" onClick={onClose} className="p-2 text-[#94979E] hover:text-[#F5F5F5] cursor-pointer" aria-label="Close modal">
            <X className="w-5 h-5" />
          </button>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#94979E]">Competition</span>
          <select
            value={competitionId}
            onChange={(e) => setCompetitionId(e.target.value)}
            className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5] focus:border-[#00D9FF] focus:outline-none"
          >
            {state.competitions.filter((c) => c.status !== 'completed').map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#94979E]">Clip Title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Overtime Ramp Save"
              className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5] focus:border-[#FF5722] focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#94979E]">Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ClipCategory)}
              className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5] focus:border-[#FF5722] focus:outline-none"
            >
              {CLIP_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#94979E]">Description</span>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief context for reviewers and voters..."
            className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5] focus:border-[#FF5722] focus:outline-none"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#94979E]">Direct Video URL</span>
            <input
              type="text"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://...mp4 or ./media/..."
              className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-xs font-mono-tech text-[#F5F5F5] focus:border-[#00D9FF] focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#94979E]">Creator Attribution</span>
            <input
              type="text"
              value={attribution}
              onChange={(e) => setAttribution(e.target.value)}
              className="px-3.5 py-2.5 bg-[#17181B] border border-[#282A30] text-sm text-[#F5F5F5] focus:border-[#00D9FF] focus:outline-none"
            />
          </label>
        </div>

        <label className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-[#393C46] hover:border-[#00D9FF] bg-[#0D0E11] text-xs text-[#94979E] hover:text-[#F5F5F5] cursor-pointer transition-colors">
          <Upload className="w-4 h-4 text-[#00D9FF]" />
          <span>Or validate local MP4 / WebM / MOV file (max 50 MB)</span>
          <input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={handleFileChange} className="hidden" />
        </label>

        <label className="flex items-start gap-2.5 text-xs text-[#94979E] cursor-pointer">
          <input
            type="checkbox"
            checked={rightsConfirmed}
            onChange={(e) => setRightsConfirmed(e.target.checked)}
            className="mt-0.5 accent-[#FF5722]"
          />
          <span>
            I confirm I created this clip or have permission to enter it into this community competition. Arbitrary iframe embeds are disabled.
          </span>
        </label>

        {error && (
          <p className="text-xs font-mono-tech text-[#FF3547] bg-[#FF3547]/10 border border-[#FF3547]/40 px-3 py-2">
            {error}
          </p>
        )}

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#282A30]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-heading font-semibold uppercase tracking-[0.12em] text-[#94979E] hover:text-[#F5F5F5] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="min-h-[44px] px-5 cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
          >
            Submit Clip
          </button>
        </div>
      </form>
    </div>
  );
}
