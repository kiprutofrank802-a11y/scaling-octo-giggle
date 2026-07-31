// Serverless function example (Node.js) for Vercel / Netlify / Cloud Functions.
// Save this file under /api/generate.js (Vercel) or appropriate serverless location.
// IMPORTANT: set GEMINI_KEY in your environment (not in client-side code).

const fetch = require('node-fetch');

module.exports = async (req, res) => {
  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST' });
    const body = req.body || {};
    const prompt = body.prompt || buildPromptFromType(body);
    if (!prompt) return res.status(400).json({ error: 'No prompt' });

    const GEMINI_KEY = process.env.GEMINI_KEY;
    if (!GEMINI_KEY) return res.status(500).json({ error: 'GEMINI_KEY not configured' });

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`;

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });

    if (!response.ok) {
      const errTxt = await response.text();
      return res.status(502).json({ error: 'Upstream error', details: errTxt });
    }
    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || JSON.stringify(data);
    res.json({ text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

function buildPromptFromType(body){
  const t = body.type;
  if(t === 'explain') return `Explain this ${body.language} code in simple terms:\n\n${body.code}`;
  if(t === 'debug') return `Find bugs and provide a corrected ${body.language} version:\n\n${body.code}`;
  if(t === 'custom') return (body.prompt || '') + '\n\nCode:\n' + (body.code || '');
  return null;
}
