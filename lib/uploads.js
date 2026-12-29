import path from 'node:path';

export const MAX_UPLOAD_SIZE = 5 * 1024 * 1024; // 5MB
export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const DOCUMENT_TYPES = [...IMAGE_TYPES, 'application/pdf'];

const MIME_EXTENSIONS = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'application/pdf': '.pdf'
};

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isUploadedFile(value) {
  return Boolean(value && typeof value === 'object' && typeof value.arrayBuffer === 'function' && value.size > 0);
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function sanitizeFileName(rawName, contentType, fallback) {
  const extension = MIME_EXTENSIONS[contentType] || '';
  const base = path
    .basename(String(rawName || ''))
    .replace(/\.[a-zA-Z0-9]{2,5}$/, '')
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 80);
  return `${base || fallback}${extension}`;
}

function detectMagicMimeType(buffer) {
  if (!buffer || buffer.length < 12) return null;
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'image/jpeg';
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (buffer.toString('latin1', 0, 4) === 'RIFF' && buffer.toString('latin1', 8, 12) === 'WEBP') return 'image/webp';
  if (buffer.toString('latin1', 0, 5) === '%PDF-') return 'application/pdf';
  return null;
}

/** Validates an upload by its actual bytes. Returns { attachment } or { error }. */
export async function readUpload(file, { label, allowed, fallbackName }) {
  if (file.size > MAX_UPLOAD_SIZE) {
    return { error: `${label} must be 5MB or smaller.` };
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  const contentType = detectMagicMimeType(buffer);
  if (!contentType || !allowed.includes(contentType)) {
    const kinds = allowed.includes('application/pdf') ? 'JPEG, PNG, WebP image, or PDF document' : 'JPEG, PNG, or WebP image';
    return { error: `${label} must be a valid ${kinds}.` };
  }
  return {
    attachment: {
      filename: sanitizeFileName(file.name, contentType, fallbackName),
      content: buffer,
      contentType
    }
  };
}
