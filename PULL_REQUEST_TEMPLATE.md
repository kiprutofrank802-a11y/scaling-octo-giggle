# ruts: add initial Ruts editor + serverless AI proxy

This pull request adds the Ruts single-page editor and a serverless API proxy for Gemini.

Files added:
- index.html — SPA editor + UI
- api/generate.js — serverless proxy for Gemini requests (uses process.env.GEMINI_KEY)
- vercel.json — Vercel config
- README.md — run & deploy instructions

Security notes:
- Do NOT add secrets to client-side code. Set GEMINI_KEY and other secrets in the deployment environment.
