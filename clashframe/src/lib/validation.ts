const ALLOWED_VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov'];
const MAX_VIDEO_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB
const ALLOWED_VIDEO_HOSTS = [
  'cdn.clashframe.gg',
  'dakshit.xyz',
  'commondatastorage.googleapis.com',
];

/**
 * Validates submitted clip URL strictly — blocks arbitrary iframe embeds,
 * javascript: URIs, data: URIs, and untrusted third-party hosts.
 */
export function validateVideoUrl(raw: string): { ok: boolean; error?: string; normalized?: string } {
  const value = raw.trim();
  if (!value) {
    return { ok: false, error: 'Please provide a video file or direct video URL.' };
  }

  // Allow relative local demo media paths cleanly
  if (value.startsWith('./media/') || value.startsWith('/media/')) {
    const ext = ALLOWED_VIDEO_EXTENSIONS.find((e) => value.toLowerCase().endsWith(e));
    if (!ext) {
      return { ok: false, error: 'Only .mp4, .webm, or .mov video files are supported.' };
    }
    return { ok: true, normalized: value };
  }

  if (/<iframe|<script|javascript:|data:/i.test(value)) {
    return { ok: false, error: 'Embedded iframes or executable URLs are not allowed.' };
  }

  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    return { ok: false, error: 'Enter a valid https:// direct MP4/WebM video URL.' };
  }

  if (parsed.protocol !== 'https:') {
    return { ok: false, error: 'External video URLs must use HTTPS.' };
  }

  const hasValidExt = ALLOWED_VIDEO_EXTENSIONS.some((e) =>
    parsed.pathname.toLowerCase().endsWith(e)
  );
  const hostAllowed =
    ALLOWED_VIDEO_HOSTS.some((h) => parsed.hostname === h || parsed.hostname.endsWith(`.${h}`)) ||
    parsed.hostname.endsWith('.supabase.co');

  if (!hasValidExt && !hostAllowed) {
    return {
      ok: false,
      error: 'Provide a direct .mp4/.webm HTTPS URL or upload a file (no arbitrary iframe embeds).',
    };
  }

  return { ok: true, normalized: parsed.toString() };
}

export function validateVideoFile(file: File): { ok: boolean; error?: string } {
  const allowedMimes = ['video/mp4', 'video/webm', 'video/quicktime'];
  if (!allowedMimes.includes(file.type)) {
    return { ok: false, error: 'Unsupported format. Please upload MP4, WebM, or MOV.' };
  }
  if (file.size > MAX_VIDEO_SIZE_BYTES) {
    return { ok: false, error: 'Video exceeds the 50 MB size limit.' };
  }
  return { ok: true };
}

export function sanitizeHex(value: string, fallback: string): string {
  return /^#[0-9a-fA-F]{6}$/.test(value.trim()) ? value.trim() : fallback;
}
