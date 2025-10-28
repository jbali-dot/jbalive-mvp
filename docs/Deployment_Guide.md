# Deployment Guide (MVP)

## 1) Local Development
- Backend
  ```bash
  cd server
  npm install
  cp .env.example .env
  npm run dev
  ```
  API at: http://localhost:5001/api/health

- Frontend
  ```bash
  cd client
  npm install
  cp .env.example .env
  # Ensure VITE_API_URL matches the backend (default below)
  # VITE_API_URL=http://localhost:5001/api
  npm run dev
  ```
  App at: http://localhost:5173

## 2) Production Deployment (One Simple Path)
- **Backend on Render** (free tier ok for testing)
  - Create a new Web Service from `server/`
  - Build command: `npm install`
  - Start command: `npm start`
  - Set env: `PORT=5001`
  - Note the public URL (e.g., `https://jbalive-api.onrender.com/api`)

- **Frontend on Vercel**
  - Import `client/` repo
  - Set env: `VITE_API_URL=https://jbalive-api.onrender.com/api`
  - Build output: Vite defaults

- Update DNS (optional) to use subdomains:
  - `app.jbalive.com` → Vercel
  - `api.jbalive.com` → Render

## 3) Next Steps Checklist
- Replace in-memory events with a DB (PostgreSQL or MongoDB Atlas)
- Add real authentication (Clerk/Auth0/NextAuth or custom JWT)
- Integrate streaming (Mux/Agora) into `Event.jsx`
- Add chat (Socket.io) and host controls
- Add Stripe for ticketing
