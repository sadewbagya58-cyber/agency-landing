import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PORTFOLIO_IMAGE_SOURCES, PORTFOLIO_VIDEO_SOURCES } from './lib/mediaSources.mjs';
import { getAllowedContentType, validateStagedAsset } from './lib/mediaValidation.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const STAGING_ROOT = path.join(PROJECT_ROOT, '.staging', 'portfolio-media');

const args = new Set(process.argv.slice(2));
const forceRebuild = args.has('--force');

function ensureParentDir(filePath) {
  mkdirSync(path.dirname(filePath), { recursive: true });
}

function runFfmpeg(ffmpegArgs) {
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...ffmpegArgs], {
    stdio: 'inherit',
  });
}

function probeMedia(filePath) {
  const raw = execFileSync(
    'ffprobe',
    ['-v', 'quiet', '-print_format', 'json', '-show_format', '-show_streams', filePath],
    { encoding: 'utf8' }
  );
  const parsed = JSON.parse(raw);
  const videoStream = (parsed.streams || []).find((s) => s.codec_type === 'video');
  const audioStream = (parsed.streams || []).find((s) => s.codec_type === 'audio');
  const durationRaw = parsed.format?.duration ? Number(parsed.format.duration) : null;
  const stats = statSync(filePath);

  return {
    width: videoStream?.width ?? null,
    height: videoStream?.height ?? null,
    codec: videoStream?.codec_name ?? null,
    pixFmt: videoStream?.pix_fmt ?? null,
    hasAudio: Boolean(audioStream),
    durationSeconds: durationRaw ? Number(durationRaw.toFixed(2)) : null,
    sizeBytes: stats.size,
  };
}

function prepareImage(item) {
  if (!existsSync(item.sourcePath)) {
    throw new Error(`Missing source image file: ${path.basename(item.sourcePath)}`);
  }

  const destPath = path.join(STAGING_ROOT, item.blobPath);
  ensureParentDir(destPath);

  if (forceRebuild || !existsSync(destPath)) {
    runFfmpeg([
      '-i',
      item.sourcePath,
      '-vf',
      "scale='min(1280,iw)':-2",
      '-c:v',
      'libwebp',
      '-q:v',
      '84',
      '-compression_level',
      '6',
      destPath,
    ]);
  }

  const meta = probeMedia(destPath);
  const contentType = getAllowedContentType(destPath);
  const check = validateStagedAsset({
    blobPath: item.blobPath,
    contentType,
    sizeBytes: meta.sizeBytes,
  });

  if (!check.ok) {
    throw new Error(check.errors.join('; '));
  }

  return {
    id: item.id,
    kind: 'image',
    blobPath: item.blobPath,
    stagedRelativePath: path.relative(PROJECT_ROOT, destPath).replace(/\\/g, '/'),
    sourceSizeBytes: statSync(item.sourcePath).size,
    contentType,
    sizeBytes: meta.sizeBytes,
    width: meta.width,
    height: meta.height,
    aspectRatio: item.aspectRatio,
    durationSeconds: null,
    posterId: null,
  };
}

function prepareVideoAndPoster(item) {
  if (!existsSync(item.sourcePath)) {
    throw new Error(`Missing source video file: ${path.basename(item.sourcePath)}`);
  }

  const videoDestPath = path.join(STAGING_ROOT, item.blobPath);
  const posterDestPath = path.join(STAGING_ROOT, item.posterBlobPath);
  ensureParentDir(videoDestPath);
  ensureParentDir(posterDestPath);

  if (forceRebuild || !existsSync(videoDestPath)) {
    runFfmpeg([
      '-i',
      item.sourcePath,
      '-c:v',
      'libx264',
      '-preset',
      'fast',
      '-profile:v',
      'high',
      '-level',
      '4.1',
      '-pix_fmt',
      'yuv420p',
      '-crf',
      '23',
      '-maxrate',
      '4500k',
      '-bufsize',
      '9000k',
      '-movflags',
      '+faststart',
      '-c:a',
      'aac',
      '-b:a',
      '128k',
      '-ac',
      '2',
      videoDestPath,
    ]);
  }

  if (forceRebuild || !existsSync(posterDestPath)) {
    const posterScale = item.aspectRatio === '9:16' ? "scale='min(720,iw)':-2" : "scale='min(960,iw)':-2";
    runFfmpeg([
      '-ss',
      String(item.posterSeekSeconds ?? 2.0),
      '-i',
      videoDestPath,
      '-frames:v',
      '1',
      '-vf',
      posterScale,
      '-c:v',
      'libwebp',
      '-q:v',
      '82',
      posterDestPath,
    ]);
  }

  const videoMeta = probeMedia(videoDestPath);
  const videoMime = getAllowedContentType(videoDestPath);
  const videoCheck = validateStagedAsset({
    blobPath: item.blobPath,
    contentType: videoMime,
    sizeBytes: videoMeta.sizeBytes,
  });
  if (!videoCheck.ok) {
    throw new Error(videoCheck.errors.join('; '));
  }

  const posterMeta = probeMedia(posterDestPath);
  const posterMime = getAllowedContentType(posterDestPath);
  const posterCheck = validateStagedAsset({
    blobPath: item.posterBlobPath,
    contentType: posterMime,
    sizeBytes: posterMeta.sizeBytes,
  });
  if (!posterCheck.ok) {
    throw new Error(posterCheck.errors.join('; '));
  }

  return [
    {
      id: item.posterId,
      kind: 'poster',
      blobPath: item.posterBlobPath,
      stagedRelativePath: path.relative(PROJECT_ROOT, posterDestPath).replace(/\\/g, '/'),
      sourceSizeBytes: null,
      contentType: posterMime,
      sizeBytes: posterMeta.sizeBytes,
      width: posterMeta.width,
      height: posterMeta.height,
      aspectRatio: item.aspectRatio,
      durationSeconds: null,
      posterId: null,
    },
    {
      id: item.id,
      kind: 'video',
      blobPath: item.blobPath,
      stagedRelativePath: path.relative(PROJECT_ROOT, videoDestPath).replace(/\\/g, '/'),
      sourceSizeBytes: statSync(item.sourcePath).size,
      contentType: videoMime,
      sizeBytes: videoMeta.sizeBytes,
      width: videoMeta.width,
      height: videoMeta.height,
      aspectRatio: item.aspectRatio,
      durationSeconds: videoMeta.durationSeconds,
      pixFmt: videoMeta.pixFmt,
      hasAudio: videoMeta.hasAudio,
      posterId: item.posterId,
    },
  ];
}

function main() {
  mkdirSync(STAGING_ROOT, { recursive: true });
  const records = [];

  console.log(`Preparing ${PORTFOLIO_IMAGE_SOURCES.length} social images...`);
  for (const img of PORTFOLIO_IMAGE_SOURCES) {
    const record = prepareImage(img);
    records.push(record);
    console.log(
      `  [IMG] ${record.blobPath} (${record.width}x${record.height}, ${(record.sizeBytes / 1024).toFixed(1)} KB)`
    );
  }

  console.log(`Preparing ${PORTFOLIO_VIDEO_SOURCES.length} MP4 videos & WebP posters...`);
  for (const vid of PORTFOLIO_VIDEO_SOURCES) {
    const [posterRecord, videoRecord] = prepareVideoAndPoster(vid);
    records.push(posterRecord, videoRecord);
    console.log(
      `  [VID] ${videoRecord.blobPath} (${videoRecord.width}x${videoRecord.height}, ${videoRecord.durationSeconds}s, ${(videoRecord.sizeBytes / (1024 * 1024)).toFixed(2)} MB) + poster ${(posterRecord.sizeBytes / 1024).toFixed(1)} KB`
    );
  }

  const totalSourceBytes = records.reduce((sum, r) => sum + (r.sourceSizeBytes || 0), 0);
  const totalStagedBytes = records.reduce((sum, r) => sum + r.sizeBytes, 0);

  const stagingManifest = {
    version: 'v1',
    generatedAt: new Date().toISOString(),
    stagingRoot: '.staging/portfolio-media',
    itemCount: records.length,
    totalSourceBytes,
    totalStagedBytes,
    items: records,
  };

  const manifestPath = path.join(STAGING_ROOT, 'staging-manifest.json');
  writeFileSync(manifestPath, JSON.stringify(stagingManifest, null, 2), 'utf8');

  console.log('\nPreparation complete.');
  console.log(
    `Original sources: ${(totalSourceBytes / (1024 * 1024)).toFixed(2)} MB -> Staged optimized copies: ${(totalStagedBytes / (1024 * 1024)).toFixed(2)} MB`
  );
  console.log(`Staging manifest written to: ${path.relative(PROJECT_ROOT, manifestPath)}`);
}

main();
