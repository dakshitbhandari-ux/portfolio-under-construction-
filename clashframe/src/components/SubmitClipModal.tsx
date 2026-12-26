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
  const [videoUrl, setVideoUrl] = useState('./media/clip-01-fps-clutch.mp4');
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
    setVideoUrl('./media/clip-02-target-snap.mp4');
    pushToast('blue', 'Clip File Checked', `${file.name} passed format and size validation.`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a title for your clip.');
      return;
    }
    if (!rightsConfirmed) {
      setError('Please confirm you have rights to submit this clip.');
      return;
    }
    const urlCheck = validateVideoUrl(videoUrl);
    if (!urlCheck.ok || !urlCheck.normalized) {
      setError(urlCheck.error ?? 'Please enter a valid video URL.');
      return;
    }
    const matchingPoster = state.clips.find((c) => c.videoUrl === urlCheck.normalized)?.posterUrl ?? './media/clip-01-fps-clutch.jpg';
    setError('');
    submitClip({
      competitionId: competitionId || state.competitions[0].id,
      title: title.trim(),
      description: description.trim() || 'Community clip submission awaiting review.',
      category,
      videoUrl: urlCheck.normalized,
      posterUrl: matchingPoster,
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
      className="fixed inset-0 z-[75] bg-black/78 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Submit Clip"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[560px] cf-cut bg-[#111214] border border-[#3F434F] p-6 max-h-[90vh] overflow-y-auto flex flex-col gap-4"
      >
        <div className="flex items-start justify-between pb-3 border-b border-[#282A30]">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#00D9FF]">Clip Entry</p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#F5F5F5] mt-1">Submit Your Moment</h2>
          </div>
          <button type="button" onClick={onClose} className="p-2 text-[#B2B6C0] hover:text-[#F5F5F5] cursor-pointer" aria-label="Close modal">
            <X className="w-5 h-5" />
          </button>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#B2B6C0]">Competition</span>
          <select value={competitionId} onChange={(e) => setCompetitionId(e.target.value)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
            {state.competitions.filter((c) => c.status !== 'completed').map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#B2B6C0]">Clip Title</span>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Overtime Ramp Save" className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]" />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#B2B6C0]">Category</span>
            <select value={category} onChange={(e) => setCategory(e.target.value as ClipCategory)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]">
              {CLIP_CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#B2B6C0]">Short Description</span>
          <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Tell voters what makes this play special..." className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]" />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#B2B6C0]">Video URL</span>
            <input type="text" value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-xs font-mono-tech text-[#F5F5F5]" />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#B2B6C0]">Creator Credit</span>
            <input type="text" value={attribution} onChange={(e) => setAttribution(e.target.value)} className="px-3.5 py-2.5 bg-[#17181B] border border-[#3F434F] text-sm text-[#F5F5F5]" />
          </label>
        </div>

        <label className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-[#3F434F] hover:border-[#00D9FF] bg-[#0D0E11] text-sm text-[#B2B6C0] hover:text-[#F5F5F5] cursor-pointer transition-colors">
          <Upload className="w-4 h-4 text-[#00D9FF]" />
          <span>Choose MP4, WebM, or MOV file (up to 50 MB)</span>
          <input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={handleFileChange} className="hidden" />
        </label>

        <label className="flex items-start gap-2.5 text-sm text-[#B2B6C0] cursor-pointer">
          <input type="checkbox" checked={rightsConfirmed} onChange={(e) => setRightsConfirmed(e.target.checked)} className="mt-1 accent-[#FF5722]" />
          <span>I created this clip or have permission to enter it in this competition.</span>
        </label>

        {error && (
          <p className="text-sm text-[#FF6B78] bg-[#FF4655]/12 border border-[#FF4655]/45 px-3 py-2">{error}</p>
        )}

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#282A30]">
          <button type="button" onClick={onClose} className="min-h-[42px] px-4 text-sm font-heading font-semibold uppercase text-[#B2B6C0] hover:text-[#F5F5F5] cursor-pointer">
            Cancel
          </button>
          <button type="submit" className="min-h-[44px] px-5 cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-sm font-bold uppercase tracking-[0.08em] cursor-pointer">
            Submit Clip
          </button>
        </div>
      </form>
    </div>
  );
}
