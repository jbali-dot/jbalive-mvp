# Technical Architecture (MVP)

## Frontend
- React (Vite) + Tailwind
- React Router for pages
- Axios for API calls
- `.env` for `VITE_API_URL`

## Backend
- Node.js + Express
- Helmet, CORS, Morgan
- In-memory store (replace with DB later)
- `.env` for PORT/JWT/DB_URL

## Streaming Path (Roadmap)
- Integrate WebRTC via Mux/Agora SDK in `client/src/pages/Event.jsx`
- Add Socket.io for signaling/chat
- Add recordings/replays

## Deployment
- Frontend: Vercel, Cloudflare Pages, or Netlify
- Backend: Render, Fly.io, Railway, or Cloudflare Workers (Express adapter)
- Use environment variables for secrets
