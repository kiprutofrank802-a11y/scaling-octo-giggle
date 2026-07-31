---
name: ruts: add initial Ruts editor + serverless AI proxy
about: "Adds the Ruts single-page editor and a serverless API proxy for Gemini."
labels: ruts, ai
assignees: []

---

This PR adds the initial Ruts editor UI (Monaco + Pyodide + Supabase placeholders) and a serverless function that proxies requests to Gemini. No secrets or keys are checked in — deployers must set GEMINI_KEY and other environment variables in their hosting provider.
