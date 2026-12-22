import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  buildPublicMediaManifest,
  getAllowedContentType,
  isSafeMediaUrl,
  isValidBlobPath,
  sanitizeErrorMessage,
  validateStagedAsset,
} from '../scripts/lib/mediaValidation.mjs';
import { PORTFOLIO_IMAGE_SOURCES, PORTFOLIO_VIDEO_SOURCES } from '../scripts/lib/mediaSources.mjs';

test('blob path validation enforces approved prefixes and blocks traversal', () => {
  assert.equal(isValidBlobPath('portfolio/v1/social/glamora-beauty-salon/elegance-intro.webp'), true);
  assert.equal(isValidBlobPath('portfolio/v1/logo-animation/portfolio-showreel-master.mp4'), true);
  assert.equal(isValidBlobPath('portfolio/v1/posters/portfolio-showreel-master.webp'), true);
  assert.equal(isValidBlobPath('portfolio/v1/videos/ai-nexstock-youtube-ad.mp4'), true);

  assert.equal(isValidBlobPath('../secrets.txt'), false);
  assert.equal(isValidBlobPath('/portfolio/v1/videos/test.mp4'), false);
  assert.equal(isValidBlobPath('portfolio/v1/videos\\bad.mp4'), false);
  assert.equal(isValidBlobPath('unapproved/prefix/file.mp4'), false);
  assert.equal(isValidBlobPath(''), false);
});

test('MIME type helper accepts only .webp and .mp4', () => {
  assert.equal(getAllowedContentType('photo.webp'), 'image/webp');
  assert.equal(getAllowedContentType('CLIP.MP4'), 'video/mp4');
  assert.equal(getAllowedContentType('script.svg'), null);
  assert.equal(getAllowedContentType('page.html'), null);
  assert.equal(getAllowedContentType('archive.zip'), null);
});

test('staged asset validation checks MIME, non-zero size, and byte limits', () => {
  const okImg = validateStagedAsset({
    blobPath: 'portfolio/v1/social/test/card.webp',
    contentType: 'image/webp',
    sizeBytes: 150_000,
  });
  assert.equal(okImg.ok, true);

  const oversizedImg = validateStagedAsset({
    blobPath: 'portfolio/v1/social/test/huge.webp',
    contentType: 'image/webp',
    sizeBytes: 6 * 1024 * 1024,
  });
  assert.equal(oversizedImg.ok, false);

  const oversizedVid = validateStagedAsset({
    blobPath: 'portfolio/v1/videos/huge.mp4',
    contentType: 'video/mp4',
    sizeBytes: 55 * 1024 * 1024,
  });
  assert.equal(oversizedVid.ok, false);

  const zeroBytes = validateStagedAsset({
    blobPath: 'portfolio/v1/videos/empty.mp4',
    contentType: 'video/mp4',
    sizeBytes: 0,
  });
  assert.equal(zeroBytes.ok, false);
});

test('isSafeMediaUrl accepts https URLs and safe local paths, rejects dangerous protocols', () => {
  assert.equal(
    isSafeMediaUrl('https://abc.public.blob.vercel-storage.com/portfolio/v1/videos/demo.mp4'),
    true
  );
  assert.equal(isSafeMediaUrl('/staging/portfolio-media/portfolio/v1/posters/demo.webp'), true);
  assert.equal(isSafeMediaUrl('http://insecure.example/demo.mp4'), false);
  assert.equal(isSafeMediaUrl('javascript:alert(1)'), false);
  assert.equal(isSafeMediaUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeMediaUrl('//evil.example/demo.mp4'), false);
  assert.equal(isSafeMediaUrl('/../secret'), false);
});

test('sanitizeErrorMessage redacts tokens before logging', () => {
  const cleaned = sanitizeErrorMessage(
    new Error('Auth failed with vercel_blob_rw_secretToken123 and Bearer abc.def.ghi')
  );
  assert.ok(!cleaned.includes('secretToken123'));
  assert.ok(!cleaned.includes('abc.def.ghi'));
  assert.match(cleaned, /\[REDACTED_BLOB_TOKEN\]/);
  assert.match(cleaned, /Bearer \[REDACTED\]/);
});

test('mediaSources maps all 16 social images and 10 videos + posters to approved paths', () => {
  assert.equal(PORTFOLIO_IMAGE_SOURCES.length, 16);
  assert.equal(PORTFOLIO_VIDEO_SOURCES.length, 10);

  for (const img of PORTFOLIO_IMAGE_SOURCES) {
    assert.equal(isValidBlobPath(img.blobPath), true, img.id);
  }
  for (const vid of PORTFOLIO_VIDEO_SOURCES) {
    assert.equal(isValidBlobPath(vid.blobPath), true, vid.id);
    assert.equal(isValidBlobPath(vid.posterBlobPath), true, vid.posterId);
  }
});

test('buildPublicMediaManifest sorts records deterministically and mediaPortfolio resolves safely', async () => {
  const manifest = buildPublicMediaManifest([
    {
      id: 'b-item',
      kind: 'video',
      blobPath: 'portfolio/v1/videos/b.mp4',
      url: 'https://store.public.blob.vercel-storage.com/portfolio/v1/videos/b.mp4',
      contentType: 'video/mp4',
      sizeBytes: 2_000_000,
      width: 1920,
      height: 1080,
      aspectRatio: '16:9',
      durationSeconds: 30,
      posterId: 'a-item',
    },
    {
      id: 'a-item',
      kind: 'poster',
      blobPath: 'portfolio/v1/posters/b.webp',
      url: 'https://store.public.blob.vercel-storage.com/portfolio/v1/posters/b.webp',
      contentType: 'image/webp',
      sizeBytes: 24_000,
      width: 960,
      height: 540,
      aspectRatio: '16:9',
    },
  ]);

  assert.equal(manifest.version, 'v1');
  assert.equal(manifest.assetCount, 2);
  assert.deepEqual(Object.keys(manifest.assets), ['a-item', 'b-item']);

  // Verify populated mediaManifest.json has all 36 valid HTTPS public Blob assets
  const committedManifest = JSON.parse(
    readFileSync(new URL('../src/data/mediaManifest.json', import.meta.url), 'utf8')
  );
  assert.equal(committedManifest.storeName, 'auraweb-portfolio-media');
  assert.equal(committedManifest.assetCount, 36);
  for (const [id, entry] of Object.entries(committedManifest.assets)) {
    assert.equal(isValidBlobPath(entry.blobPath), true, id);
    assert.equal(isSafeMediaUrl(entry.url), true, id);
    assert.ok(entry.url.startsWith('https://'), id);
  }
});
