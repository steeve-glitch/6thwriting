/**
 * 6thwriting.mrbell.app Worker.
 *
 * Serves the built React app from ./dist, plus one endpoint:
 *   POST /api/chat  -> the book helper ("Detective Muldoon AI" etc.)
 *
 * The Gemini key lives in the GEMINI_API_KEY secret, never in the client
 * bundle (the old Vercel build expected VITE_GEMINI_API_KEY, which would have
 * shipped the key to every browser). The system prompt is built here too, so
 * a student can't rewrite it from the browser.
 */
import { buildSystemPrompt } from './prompt.js';

const LIMITS = {
  message: 800, // characters in the student's new message
  turns: 12, // earlier messages kept as history
  turnChars: 1500,
  data: 2500, // activity context from the page
  short: 80, // name, book, activity
};

const FALLBACK = "I'm having a little trouble thinking right now. Can you ask that again?";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/chat') return chat(request, env);
    return env.ASSETS.fetch(request);
  },
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}

const clip = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');

async function chat(request, env) {
  if (request.method !== 'POST') return json({ error: 'POST only' }, 405);

  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  if (env.CHAT_LIMITER) {
    const { success } = await env.CHAT_LIMITER.limit({ key: ip });
    if (!success) {
      return json({ reply: "Whoa, that's a lot of questions! Take a minute to work on your answer, then ask me again." }, 429);
    }
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Bad JSON' }, 400);
  }

  const message = clip(body?.message, LIMITS.message).trim();
  if (!message) return json({ error: 'Empty message' }, 400);

  const ctx = body?.context || {};
  const context = {
    studentName: clip(ctx.studentName, LIMITS.short).trim(),
    book: clip(ctx.book, LIMITS.short).trim(),
    activity: clip(ctx.activity, LIMITS.short).trim(),
    data: clip(ctx.data, LIMITS.data),
  };

  const history = (Array.isArray(body?.history) ? body.history : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string' && m.text.trim())
    .slice(-LIMITS.turns)
    .map((m) => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text.slice(0, LIMITS.turnChars) }] }));
  // Gemini wants the conversation to open with a user turn.
  while (history.length && history[0].role !== 'user') history.shift();

  if (!env.GEMINI_API_KEY) {
    console.error('GEMINI_API_KEY secret is not set');
    return json({ reply: FALLBACK }, 503);
  }

  const model = env.GEMINI_MODEL || 'gemini-2.5-flash';
  const payload = {
    systemInstruction: { parts: [{ text: buildSystemPrompt(context) }] },
    contents: [...history, { role: 'user', parts: [{ text: message }] }],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 400,
      thinkingConfig: { thinkingBudget: 0 },
    },
    safetySettings: [
      'HARM_CATEGORY_HARASSMENT',
      'HARM_CATEGORY_HATE_SPEECH',
      'HARM_CATEGORY_SEXUALLY_EXPLICIT',
      'HARM_CATEGORY_DANGEROUS_CONTENT',
    ].map((category) => ({ category, threshold: 'BLOCK_LOW_AND_ABOVE' })),
  };

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        body: JSON.stringify(payload),
      },
    );
    if (!res.ok) {
      console.error('Gemini error', res.status, (await res.text()).slice(0, 500));
      return json({ reply: FALLBACK }, 502);
    }
    const data = await res.json();
    const cand = data?.candidates?.[0];
    const text = (cand?.content?.parts || []).map((p) => p.text || '').join('').trim();
    if (!text) {
      console.warn('Gemini empty reply', cand?.finishReason, data?.promptFeedback?.blockReason);
      return json({ reply: "Let's keep our chat about the book and your writing. What are you working on right now?" });
    }
    return json({ reply: text });
  } catch (err) {
    console.error('Gemini fetch failed', err);
    return json({ reply: FALLBACK }, 502);
  }
}
