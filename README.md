# Ruts (ready-to-deploy)

This repo contains a front-end single-page editor (Monaco + Pyodide) and a serverless endpoint to proxy calls to Gemini so you don't expose the GEMINI_KEY client-side.

Important: DO NOT put GEMINI_KEY, VERCEL_TOKEN, or any other secret in client-side code.

## Files
- index.html — SPA editor + UI
- api/generate.js — serverless proxy for Gemini requests
- vercel.json — Vercel config

## Local testing (static)
1. Clone repo
2. Serve statically:
   - Python 3: `python -m http.server 8000` (open http://localhost:8000)
   - Or use `npx serve` or VS Code Live Server

Note: API calls to `/api/generate` will fail locally unless you run a local serverless emulator or implement a local Node server.

## Deploy to Vercel (recommended)
1. Create a GitHub repo and push these files, or `vercel` directly.
2. Set environment variables in Vercel dashboard for the project:
   - GEMINI_KEY (your server-side Google generative API key)
   - SUPABASE_URL, SUPABASE_KEY (if used)
3. Connect the GitHub repository to Vercel OR use the Vercel CLI:
   - `npm i -g vercel`
   - `vercel login`
   - `vercel --prod`
4. Vercel will deploy and serve `index.html` as static and `api/generate` as serverless function.

## Deploy to Netlify
- Place `api/generate.js` in `netlify/functions/generate.js` and use Netlify functions. Set env vars in Netlify UI.

## Security notes
- Keep GEMINI_KEY server-side — never bake it into index.html.
- Supabase: expose only anon/public keys client-side. Any service-role key must be kept server-side.
- Avoid eval on user code or running arbitrary code without proper sandboxing — running untrusted JavaScript or Python from users could be risky.

## Want me to deploy for you?
I can push these files to a GitHub repo and create the Vercel deployment if you provide:
- GitHub owner/name and permission to push (or invite me), or
- A repo URL and confirm I should create files there.

Otherwise, follow the instructions above and tell me if you want the GitHub actions or a CI flow added.
