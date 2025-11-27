Local development with backend

This project includes a small local backend to proxy requests to the OpenAI API during development. Follow these steps to run frontend and backend together:

1. Copy the example env file and set your OpenAI API key:

```powershell
copy .env.example .env
$env:OPENAI_API_KEY="sk-xxxx-your-key-xxxx"
# (or use `setx OPENAI_API_KEY "sk-xxxx-your-key-xxxx"` for persistent env)
```

2. Install dependencies (if you haven't already):

```powershell
npm install
```

3. Start both backend and frontend together:

```powershell
npm run dev:all
```

4. If you prefer to run them separately (useful for debugging):

```powershell
# In terminal 1:
$env:OPENAI_API_KEY="sk-xxxx-your-key-xxxx"
npm run dev:backend   # starts local backend on port 5174

# In terminal 2:
npm run dev           # starts Vite frontend on port 8080
```

Notes:
- The backend listens on `http://localhost:5174` and the Vite dev server proxies `/api` requests to it.
- Ensure you have Node v18+ so `fetch` is available in Node for `server.js`.
- Never commit your real `OPENAI_API_KEY` to source control. Use `.env` (gitignored) for local secrets.
