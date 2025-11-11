# Full Free Hosting System - Frontend + Backend (GitHub Pages + Render)

This repository contains:
- `frontend/` : static site (host on GitHub Pages)
- `backend/` : Node.js Express + Socket.IO backend (deploy to Render.com or Railway)

## Quick flow (recommended, free)
1. Push repo to GitHub.
2. Host `frontend/` on GitHub Pages (Settings → Pages → branch `main`, folder `/frontend`).
3. Deploy `backend/` on Render.com as a Web Service:
   - Connect your GitHub repo
   - Select `backend/` as the root for the service
   - Build command: `npm install`
   - Start command: `npm start`
   - Add environment variables: `ADMIN_USER`, `ADMIN_PASS`, `JWT_SECRET`
4. In GitHub Pages served site open `/admin-logs.html`, set Backend URL to your Render service URL (e.g. `https://mybotshosting.onrender.com`), login `monster / monster@5656` and view live logs.

## Notes
- Render free tier provides HTTPS and auto redeploy from GitHub commits.
- For a custom domain, configure DNS: CNAME for GitHub Pages and Render as instructed by each provider.
- If you prefer Railway, the backend also works there (start command `node index.js`).
