# Vercel Deployment Guide — Chelmark Staffing

This guide explains how to deploy the Chelmark Staffing website to Vercel.

---

## Architecture Overview

This is a full-stack application:

- **Frontend:** React 19 + Vite (builds to `dist/public/`)
- **Backend:** Express 4 + tRPC (runs as a Vercel Serverless Function via `api/server.ts`)
- **Database:** MySQL/TiDB (external — must be accessible from Vercel)
- **File Storage:** AWS S3 / CloudFront (external)
- **Auth:** Manus OAuth

---

## Step 1 — Connect GitHub to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **Add New Project**
3. Import the `Bisheshguragain/chelmark-staffing` GitHub repository
4. Vercel will auto-detect the `vercel.json` configuration

---

## Step 2 — Configure Build Settings

Vercel should auto-read these from `vercel.json`, but verify:

| Setting | Value |
|---|---|
| Framework Preset | **Other** |
| Build Command | `pnpm build` |
| Output Directory | `dist/public` |
| Install Command | `pnpm install` |
| Node.js Version | **20.x** (recommended) |

---

## Step 3 — Set Environment Variables

In the Vercel Dashboard → Project → Settings → Environment Variables, add **all** of the following:

### Required — Database

| Variable | Description |
|---|---|
| `DATABASE_URL` | MySQL/TiDB connection string (e.g. `mysql://user:pass@host:3306/dbname`) |

### Required — Authentication

| Variable | Description |
|---|---|
| `JWT_SECRET` | Session cookie signing secret (long random string) |
| `VITE_APP_ID` | Manus OAuth application ID |
| `OAUTH_SERVER_URL` | Manus OAuth backend base URL |
| `VITE_OAUTH_PORTAL_URL` | Manus login portal URL |
| `OWNER_OPEN_ID` | Owner's Manus Open ID |
| `OWNER_NAME` | Owner's name |

### Required — Manus Built-in APIs

| Variable | Description |
|---|---|
| `BUILT_IN_FORGE_API_URL` | Manus built-in API URL |
| `BUILT_IN_FORGE_API_KEY` | Manus built-in API key (server-side) |
| `VITE_FRONTEND_FORGE_API_KEY` | Frontend Forge API key |
| `VITE_FRONTEND_FORGE_API_URL` | Frontend Forge API URL |

### Required — File Storage (S3/CloudFront)

| Variable | Description |
|---|---|
| `AWS_ACCESS_KEY_ID` | AWS/S3 access key |
| `AWS_SECRET_ACCESS_KEY` | AWS/S3 secret key |
| `AWS_REGION` | S3 region (e.g. `eu-west-2`) |
| `S3_BUCKET_NAME` | S3 bucket name |

### Optional — Analytics

| Variable | Description |
|---|---|
| `VITE_ANALYTICS_ENDPOINT` | Umami analytics endpoint |
| `VITE_ANALYTICS_WEBSITE_ID` | Umami website ID |

### App Branding

| Variable | Description |
|---|---|
| `VITE_APP_TITLE` | Site title (e.g. `Chelmark Staffing Ltd`) |
| `VITE_APP_LOGO` | Logo URL |

---

## Step 4 — Custom Domain

1. In Vercel Dashboard → Project → Settings → Domains
2. Add `chelmark.co.uk` and `www.chelmark.co.uk`
3. Update your DNS at IONOS:
   - Add a **CNAME** record: `www` → `cname.vercel-dns.com`
   - Add an **A** record: `@` → `76.76.21.21` (Vercel's IP)
4. Vercel will automatically provision SSL certificates

---

## Step 5 — Deploy

Click **Deploy** in the Vercel Dashboard. The build process:

1. Runs `pnpm install` to install dependencies
2. Runs `pnpm build` which:
   - Builds the React frontend with Vite → `dist/public/`
   - Bundles the Express server with esbuild → `dist/index.js`
3. Deploys `dist/public/` as static assets
4. Deploys `api/server.ts` as a Serverless Function

---

## How Routing Works

The `vercel.json` rewrites handle routing:

| Request | Handled By |
|---|---|
| `/api/*` | `api/server.ts` (Express serverless function) |
| `/sitemap.xml` | `api/server.ts` (reads from `client/public/`) |
| `/robots.txt` | `api/server.ts` (reads from `client/public/`) |
| `/llms.txt` | `api/server.ts` (reads from `client/public/`) |
| `/llms-full.txt` | `api/server.ts` (reads from `client/public/`) |
| All other routes | `dist/public/index.html` (React SPA) |

---

## Important Notes

### Database
The app uses MySQL/TiDB. Make sure your database is accessible from Vercel's serverless functions (i.e., not restricted to specific IP addresses, or whitelist `0.0.0.0/0` for Vercel's dynamic IPs).

### Serverless Cold Starts
Vercel serverless functions have cold starts (typically 1–3 seconds on first request). This is normal for the free/hobby tier. Upgrade to Vercel Pro for better performance.

### File Uploads
CV uploads go directly to S3 via the `/api/upload-cv` endpoint. This works fine on Vercel as long as AWS credentials are set.

### Session Persistence
Sessions use JWT cookies (stateless), so they work correctly across serverless function instances.

---

## Troubleshooting

**Build fails with "Cannot find module"**
- Ensure all imports in `api/server.ts` use correct relative paths
- Run `pnpm check` locally to catch TypeScript errors before deploying

**Database connection errors**
- Verify `DATABASE_URL` is set correctly in Vercel environment variables
- Ensure the database allows connections from Vercel's IP range

**Static files not found (robots.txt, sitemap.xml)**
- These are served by the `api/server.ts` function which reads from `client/public/`
- The `client/public/` directory is included in the deployment

**OAuth not working**
- Ensure `VITE_OAUTH_PORTAL_URL` and `OAUTH_SERVER_URL` are set
- Add your Vercel domain to the OAuth application's allowed redirect URIs

---

## Local Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server locally
pnpm start
```
