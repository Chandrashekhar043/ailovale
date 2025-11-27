# 🚀 START HERE

## Quick Start

**For local development with the backend:**

👉 See **[LOCAL_SETUP.md](./LOCAL_SETUP.md)** for step-by-step instructions on:
- Setting up `.env` with your OpenAI API key
- Running frontend + backend together with `npm run dev:all`
- Debugging individual services

## What's in this project

- **Frontend:** React + TypeScript + Vite + Tailwind CSS + shadcn-ui
- **Backend:** Lightweight Node.js server (`server.js`) that proxies OpenAI API calls
- **Chat UI:** Full chat interface with message history and chat sidebar

## Key files

- `src/App.tsx` — Main app layout (fixed alignment)
- `src/pages/Chat.tsx` — Chat page with message handling
- `server.js` — Local backend server for `/api/chat`
- `vite.config.ts` — Dev proxy configuration (forwards `/api` to backend)
- `package.json` — Scripts including `dev:all` to run both together

## Scripts

```bash
npm run dev         # Start frontend only (port 8080)
npm run dev:backend # Start backend only (port 5174)
npm run dev:all     # Start frontend + backend together
npm run build       # Build for production
```

## Troubleshooting

- **Backend not responding?** Check `OPENAI_API_KEY` env var is set
- **"fetch is not defined"?** Update Node to v18+
- **Port already in use?** Check what's running on 8080 and 5174

**Need help?** Check [LOCAL_SETUP.md](./LOCAL_SETUP.md) for detailed instructions.
