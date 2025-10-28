# JBAlive — MVP Starter Pack

This pack contains a working skeleton for the JBAlive live-events platform MVP.

## Contents
- `client/` — React (Vite) + Tailwind front-end
- `server/` — Node.js + Express back-end (REST API)
- `docs/` — Feature specs, API specs, technical architecture, deployment guide
- `scripts/` — Utility scripts/placeholders for deployments and seeding

## Quickstart
1) Install Node 18+ and npm.
2) In separate terminals:

```bash
cd server && npm install && cp .env.example .env && npm run dev
```

```bash
cd client && npm install && npm run dev
```

- Frontend: http://localhost:5173
- Backend:  http://localhost:5001/api/health

Read `docs/Deployment_Guide.md` for full instructions (including Cloudflare/Vercel options).
