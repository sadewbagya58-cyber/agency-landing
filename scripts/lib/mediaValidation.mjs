export const ALLOWED_BLOB_PREFIXES = [
  'portfolio/v1/social/',
  'portfolio/v1/videos/',
  'portfolio/v1/posters/',
  'portfolio/v1/logo-animation/',
];

export const ALLOWED_MIME_TYPES = {
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
};

export const MAX_FILE_BYTES = {
  'image/webp': 5 * 1024 * 1024, // 5 MB max for optimized WebP images & posters
  'video/mp4': 50 * 1024 * 1024, // 50 MB max for compressed H.264 MP4 clips
};

export const MULTIPART_THRESHOLD_BYTES = 4 * 1024 * 1024; // 4 MB

/**
 * Validates that a relative Blob object pathname is safe, deterministic, and within approved prefixes.
 */
export function isValidBlobPath(blobPath) {
  if (typeof blobPath !== 'string' || !blobPath) return false;
  if (blobPath.startsWith('/') || blobPath.includes('\\') || blobPath.includes('..')) return false;
  if (!/^[a-z0-9/._-]+$/i.test(blobPath)) return false;
  return ALLOWED_BLOB_PREFIXES.some((prefix) => blobPath.startsWith(prefix));
}

/**
 * Infers contentType strictly from allowed extensions (no arbitrary MIME uploads).
 */
export function getAllowedContentType(filePath) {
  const lower = String(filePath || '').toLowerCase();
  for (const [ext, mime] of Object.entries(ALLOWED_MIME_TYPES)) {
    if (lower.endsWith(ext)) return mime;
  }
  return null;
}

/**
 * Validates staged file path, MIME type, non-empty size, and maximum allowed size.
 */
export function validateStagedAsset({ blobPath, contentType, sizeBytes }) {
  const errors = [];

  if (!isValidBlobPath(blobPath)) {
    errors.push(`Invalid or unapproved blobPath: ${blobPath}`);
  }

  const maxBytes = MAX_FILE_BYTES[contentType];
  if (!maxBytes) {
    errors.push(`Unsupported MIME contentType: ${contentType || 'unknown'}`);
  } else if (typeof sizeBytes !== 'number' || !Number.isFinite(sizeBytes) || sizeBytes <= 0) {
    errors.push(`Invalid file size for ${blobPath}: ${sizeBytes}`);
  } else if (sizeBytes > maxBytes) {
    errors.push(
      `File exceeds maximum size for ${contentType} (${sizeBytes} > ${maxBytes} bytes): ${blobPath}`
    );
  }

  return {
    ok: errors.length === 0,
    errors,
  };
}

/**
 * Validates public media URLs before storing or rendering in frontend modules.
 * Allows https:// URLs or clean root-relative local staging paths during offline tests.
 */
export function isSafeMediaUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//') && !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Strips potential Bearer / Vercel Blob tokens from error strings before printing logs.
 */
export function sanitizeErrorMessage(err) {
  const raw = err instanceof Error ? err.message : String(err || 'Unknown error');
  return raw
    .replace(/vercel_blob_[a-z0-9_]+/gi, '[REDACTED_BLOB_TOKEN]')
    .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, 'Bearer [REDACTED]')
    .replace(/vck_[A-Za-z0-9._-]+/gi, '[REDACTED_OIDC_TOKEN]');
}

/**
 * Builds a deterministic JSON manifest structure keyed by asset id.
 */
export function buildPublicMediaManifest(items, { storeName = 'auraweb-portfolio-media' } = {}) {
  const sorted = [...items].sort((a, b) => a.id.localeCompare(b.id));
  const assets = {};

  for (const item of sorted) {
    assets[item.id] = {
      kind: item.kind,
      blobPath: item.blobPath,
      url: item.url,
      contentType: item.contentType,
      sizeBytes: item.sizeBytes,
      width: item.width ?? null,
      height: item.height ?? null,
      aspectRatio: item.aspectRatio ?? null,
      durationSeconds: item.durationSeconds ?? null,
      posterId: item.posterId ?? null,
    };
  }

  return {
    version: 'v1',
    storeName,
    generatedAt: new Date().toISOString(),
    assetCount: sorted.length,
    assets,
  };
}
