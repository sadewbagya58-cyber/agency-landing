# AuraWeb Portfolio Media — Vercel Blob Setup & Upload Guide

**Store:** `auraweb-portfolio-media` (Access: `public`, Region: `BOM1` / Mumbai)

---

## 1. Existing vs Required Credentials

The linked Vercel project (`agency-landing`) already provides `BLOB_STORE_ID` and `BLOB_WEBHOOK_PUBLIC_KEY` in Vercel Production/Preview environments.

For running the **authorized local upload script** (`scripts/upload-portfolio-media.mjs`), a read/write credential is required **only in untracked `.env.local`** (never in git, never prefixed with `VITE_`):

1. Open Vercel Dashboard -> **Storage** -> **`auraweb-portfolio-media`** -> **.env.local** (or **Tokens**).
2. Copy `BLOB_READ_WRITE_TOKEN` into `agency-landing/.env.local`:
   ```env
   BLOB_READ_WRITE_TOKEN=vercel_blob_rw_...
   ```
   *(Alternative if using short-lived OIDC tokens via Vercel CLI: run `vercel env pull .env.local` while signed into the project team to populate `VERCEL_OIDC_TOKEN` and `BLOB_STORE_ID` temporarily.)*
3. Confirm `.env.local` is ignored by Git (`.gitignore` already excludes `*.local` and `.env.*`).

---

## 2. Step 1 — Prepare Optimized Staged Media (Read-Only on Originals)

This reads original PNG/MP4 files from the five Desktop folders without touching them and writes optimized `.webp` images, H.264/AAC `+faststart` `.mp4` videos, and `.webp` posters into `.staging/portfolio-media/` (gitignored):

```bash
node scripts/prepare-portfolio-media.mjs
```

Add `--force` to regenerate already-staged files.

---

## 3. Step 2 — Validate Upload Plan (Dry Run)

Run dry-run mode first to verify MIME types, deterministic Blob paths (`portfolio/v1/...`), byte limits, and multipart upload flags without sending files to Vercel:

```bash
node scripts/upload-portfolio-media.mjs --dry-run
```

---

## 4. Step 3 — Authorized Live Upload & Manifest Generation

Once credentials are confirmed in `.env.local` and approved for release:

```bash
node scripts/upload-portfolio-media.mjs --upload
```

- Already-uploaded paths under `portfolio/v1/` are skipped automatically unless `--overwrite` is explicitly passed.
- After upload, `src/data/mediaManifest.json` is automatically updated with the verified `https://*.public.blob.vercel-storage.com/...` URLs consumed by `src/data/mediaPortfolio.js`.
- Tokens are never printed to stdout/stderr logs.
