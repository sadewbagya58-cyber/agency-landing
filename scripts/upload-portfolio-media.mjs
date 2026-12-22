import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { list, put } from '@vercel/blob';
import {
  buildPublicMediaManifest,
  getAllowedContentType,
  MULTIPART_THRESHOLD_BYTES,
  sanitizeErrorMessage,
  validateStagedAsset,
} from './lib/mediaValidation.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DEFAULT_STAGING_MANIFEST = path.join(
  PROJECT_ROOT,
  '.staging',
  'portfolio-media',
  'staging-manifest.json'
);
const DEFAULT_OUTPUT_MANIFEST = path.join(PROJECT_ROOT, 'src', 'data', 'mediaManifest.json');

const args = new Set(process.argv.slice(2));
const isUploadRequested = args.has('--upload');
const isDryRun = args.has('--dry-run') || !isUploadRequested;
const allowOverwrite = args.has('--overwrite');

function loadLocalEnvFile(filePath) {
  if (!existsSync(filePath)) return;
  const content = readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined || process.env[key] === '') {
      process.env[key] = val;
    }
  }
}

async function fetchExistingBlobMap(authOptions) {
  const existing = new Map();
  let cursor;
  do {
    const page = await list({
      prefix: 'portfolio/v1/',
      cursor,
      limit: 500,
      ...authOptions,
    });
    for (const blob of page.blobs) {
      existing.set(blob.pathname, blob);
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return existing;
}

function getBlobAuthOptions() {
  const rwToken = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
  const oidcToken = (process.env.VERCEL_OIDC_TOKEN || '').trim();
  const storeId = (process.env.BLOB_STORE_ID || '').trim();

  if (rwToken) {
    return { mode: 'rw-token', options: { token: rwToken } };
  }
  if (oidcToken && storeId) {
    return { mode: 'oidc', options: { oidcToken, storeId } };
  }
  return null;
}

async function main() {
  loadLocalEnvFile(path.join(PROJECT_ROOT, '.env.local'));

  if (!existsSync(DEFAULT_STAGING_MANIFEST)) {
    console.error(
      'Staging manifest missing. Run `node scripts/prepare-portfolio-media.mjs` first.'
    );
    process.exit(1);
  }

  const stagingManifest = JSON.parse(readFileSync(DEFAULT_STAGING_MANIFEST, 'utf8'));
  const items = stagingManifest.items || [];

  if (items.length === 0) {
    console.error('Staging manifest contains 0 items.');
    process.exit(1);
  }

  const validatedEntries = [];
  for (const item of items) {
    const absPath = path.resolve(PROJECT_ROOT, item.stagedRelativePath);
    if (!existsSync(absPath)) {
      throw new Error(`Missing staged file on disk: ${item.stagedRelativePath}`);
    }
    const stat = statSync(absPath);
    const contentType = getAllowedContentType(absPath);
    const check = validateStagedAsset({
      blobPath: item.blobPath,
      contentType,
      sizeBytes: stat.size,
    });
    if (!check.ok) {
      throw new Error(`Validation failed: ${check.errors.join('; ')}`);
    }
    validatedEntries.push({
      ...item,
      absPath,
      contentType,
      sizeBytes: stat.size,
      multipart: stat.size > MULTIPART_THRESHOLD_BYTES,
    });
  }

  if (isDryRun) {
    console.log('=== AuraWeb Vercel Blob Upload — DRY RUN MODE ===');
    console.log('No files will be uploaded and no remote store calls will run.');
    console.log(`Validated ${validatedEntries.length} staged assets cleanly:\n`);
    for (const entry of validatedEntries) {
      const sizeText =
        entry.sizeBytes > 1024 * 1024
          ? `${(entry.sizeBytes / (1024 * 1024)).toFixed(2)} MB`
          : `${(entry.sizeBytes / 1024).toFixed(1)} KB`;
      console.log(
        `  [DRY-RUN] ${entry.blobPath} | ${entry.contentType} | ${sizeText} | multipart=${entry.multipart}`
      );
    }
    const auth = getBlobAuthOptions();
    console.log(
      `\nCredential check: ${auth ? `Auth configured (${auth.mode})` : 'Missing BLOB_READ_WRITE_TOKEN (required before live --upload)'}`
    );
    console.log('To perform actual upload later (after credential setup):');
    console.log('  node scripts/upload-portfolio-media.mjs --upload');
    return;
  }

  const auth = getBlobAuthOptions();
  if (!auth) {
    console.error(
      'Upload aborted: No Blob write credential found in environment or .env.local.\n' +
        'Set BLOB_READ_WRITE_TOKEN in untracked .env.local (never commit secrets), then re-run with --upload.'
    );
    process.exit(1);
  }

  console.log(`Checking existing blobs under portfolio/v1/ (${auth.mode})...`);
  const existingMap = await fetchExistingBlobMap(auth.options);
  const manifestRecords = [];

  for (const entry of validatedEntries) {
    const existingBlob = existingMap.get(entry.blobPath);
    if (existingBlob && !allowOverwrite) {
      console.log(`  [SKIP duplicate] ${entry.blobPath} -> existing URL preserved`);
      manifestRecords.push({
        ...entry,
        url: existingBlob.url,
      });
      continue;
    }

    console.log(
      `  [UPLOADING] ${entry.blobPath} (${(entry.sizeBytes / 1024).toFixed(1)} KB, multipart=${entry.multipart})...`
    );
    const uploaded = await put(entry.blobPath, readFileSync(entry.absPath), {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite,
      contentType: entry.contentType,
      cacheControlMaxAge: 31536000,
      multipart: entry.multipart,
      abortSignal: AbortSignal.timeout(600_000),
      ...auth.options,
    });

    console.log(
      `  [UPLOADED] ${entry.blobPath} (${(entry.sizeBytes / 1024).toFixed(1)} KB) -> ${uploaded.url}`
    );
    manifestRecords.push({
      ...entry,
      url: uploaded.url,
    });
  }

  const publicManifest = buildPublicMediaManifest(manifestRecords);
  writeFileSync(DEFAULT_OUTPUT_MANIFEST, JSON.stringify(publicManifest, null, 2), 'utf8');
  console.log(`\nPublic media manifest written to ${path.relative(PROJECT_ROOT, DEFAULT_OUTPUT_MANIFEST)}.`);
}

main().catch((err) => {
  console.error(`Upload script failed: ${sanitizeErrorMessage(err)}`);
  process.exit(1);
});
