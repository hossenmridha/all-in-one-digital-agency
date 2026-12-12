/* ============================================================
   CONTACT FORM → TELEGRAM NOTIFICATION
   Vercel serverless function (Node 18+). Endpoint: POST /api/contact
   Required environment variables (set in Vercel dashboard):
     TELEGRAM_BOT_TOKEN  — bot token from @BotFather
     TELEGRAM_CHAT_ID    — your Telegram user/group id
   Local dev: put them in .env.local (git-ignored) or export in shell.
   ============================================================ */

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

/* --- very light in-memory rate limit (per serverless instance) --- */
const hits = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (arr.length >= 6) return true;
  arr.push(now);
  hits.set(ip, arr);
  return false;
}

/* --- Telegram HTML needs escaped entities --- */
function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function clip(s, n) {
  s = String(s || '').trim();
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

function buildMessage(d) {
  const services = (d.services || '').trim() || '—';
  const goal = clip(d.goal, 800) || '—';
  const business = clip(d.business, 120) || '—';
  const time = new Date().toLocaleString('en-GB', {
    timeZone: 'Asia/Dhaka',
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
  return [
    '🔔 <b>New Project Brief</b>',
    '<i>All In One Digital Agency</i>',
    '',
    '👤 <b>Name:</b> ' + esc(clip(d.name, 100)),
    '🏢 <b>Business:</b> ' + esc(business),
    '📧 <b>Email:</b> ' + esc(d.email),
    '🛠 <b>Services:</b> ' + esc(clip(services, 200)),
    '🎯 <b>90-day goal:</b> ' + esc(goal),
    '',
    '🌐 <b>Source:</b> ' + esc(clip(d.source, 120) || 'Contact form'),
    '🕒 <b>Time:</b> ' + time + ' (Asia/Dhaka)',
  ].join('\n');
}

async function sendToTelegram(text) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const r = await fetch('https://api.telegram.org/bot' + BOT_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: ctrl.signal,
    });
    const data = await r.json().catch(() => ({}));
    return { ok: r.ok && data.ok, status: r.status, data };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async function handler(req, res) {
  /* health check */
  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, service: 'contact-api' });
  }
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS, GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const ip =
    (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress || 'unknown';
  if (isRateLimited(ip)) {
    return res.status(429).json({ ok: false, error: 'Too many requests — try again later.' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();

  /* honeypot: bots fill hidden fields — pretend success, drop silently */
  if (String(body.company || '').trim() !== '') {
    return res.status(200).json({ ok: true });
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  if (name.length < 2 || name.length > 100 || !emailOk || email.length > 150) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid name and email.' });
  }
  if (!BOT_TOKEN || !CHAT_ID) {
    console.error('Missing TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID env vars');
    return res.status(500).json({ ok: false, error: 'Server not configured.' });
  }

  try {
    const result = await sendToTelegram(buildMessage({ ...body, name, email }));
    if (!result.ok) {
      console.error('Telegram send failed:', result.status, JSON.stringify(result.data));
      return res.status(502).json({ ok: false, error: 'Could not deliver your message. Please email us directly.' });
    }
    return res.status(200).json({ ok: true, message_id: result.data.result && result.data.result.message_id });
  } catch (err) {
    console.error('Telegram error:', err && err.message);
    return res.status(502).json({ ok: false, error: 'Could not deliver your message. Please email us directly.' });
  }
};

module.exports.buildMessage = buildMessage;
