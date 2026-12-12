/* ============================================================
   TEST: exercises the REAL api/contact.js handler with the REAL
   Telegram credentials from API.txt (never committed).
   Simulates a client submitting the contact form, plus edge cases.
   Run:  node tools/test-telegram.mjs
   ============================================================ */
import { readFileSync } from 'fs';

/* load credentials from API.txt */
const raw = readFileSync('API.txt', 'utf8');
const token = (raw.match(/API:\s*([^\s]+)/) || [])[1];
const chatId = (raw.match(/Id:\s*([^\s]+)/) || [])[1];
if (!token || !chatId) {
  console.error('API.txt parse failed');
  process.exit(1);
}
console.log('Token:', token.slice(0, 10) + '…', '| Chat:', chatId);

/* 1) verify bot identity */
const me = await fetch('https://api.telegram.org/bot' + token + '/getMe').then((r) => r.json());
console.log('\n[getMe] ok:', me.ok, '| bot:', me.ok ? '@' + me.result.username : me.description);

/* 2) load the REAL handler and set env */
process.env.TELEGRAM_BOT_TOKEN = token;
process.env.TELEGRAM_CHAT_ID = chatId;
const mod = await import('../api/contact.js');
const handler = mod.default;

function mockRes() {
  const res = { statusCode: 0, body: null, headers: {} };
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (b) => { res.body = b; return res; };
  res.end = () => res;
  res.setHeader = (k, v) => { res.headers[k] = v; };
  return res;
}
async function call(payload) {
  const req = { method: 'POST', headers: { 'x-forwarded-for': 'test-local' }, body: payload };
  const res = mockRes();
  await handler(req, res);
  return res;
}

/* 3) TEST 1 — realistic client submission (should send to Telegram) */
const lead = {
  name: 'Test Client (Site Test)',
  business: 'testclient.com',
  email: 'test@example.com',
  services: 'SEO, Google Ads',
  goal: 'This is an automated test submission to verify the Telegram notification works end-to-end.',
  company: '',
  source: 'Contact Page test — tools/test-telegram.mjs',
};
console.log('\n[TEST 1] real client-style submission…');
const r1 = await call(lead);
console.log('HTTP', r1.statusCode, '| response:', JSON.stringify(r1.body));
const delivered = r1.statusCode === 200 && r1.body && r1.body.ok;

/* 4) TEST 2 — validation: bad email should be rejected (400) */
const r2 = await call({ name: 'X', email: 'not-an-email' });
console.log('\n[TEST 2] bad email rejected:', r2.statusCode === 400 ? 'YES ✓' : 'NO ✗ (got ' + r2.statusCode + ')');

/* 5) TEST 3 — honeypot silently dropped */
const r3 = await call({ name: 'Bot Bot', email: 'spam@bot.tld', company: 'spammy-honeypot' });
console.log('[TEST 3] honeypot silently dropped:', r3.statusCode === 200 && r3.body.ok ? 'YES ✓' : 'NO ✗');

/* 6) TEST 4 — duplicate burst: 8 rapid submissions, some should rate-limit */
let limited = 0;
for (let i = 0; i < 8; i++) {
  const r = await call({ name: 'Flood Test', email: 'flood@test.tld', goal: 'flood ' + i });
  if (r.statusCode === 429) limited++;
}
console.log('[TEST 4] rate limit kicked in after burst:', limited > 0 ? 'YES ✓ (' + limited + '/8 blocked)' : 'NO ✗');

console.log('\n========== RESULT ==========');
if (delivered && me.ok) {
  console.log('✅ TELEGRAM NOTIFICATION WORKS');
  console.log('   message_id:', r1.body.message_id, '— check your Telegram now, the test lead should be there.');
  console.log('   Bot: @' + me.result.username + ' → chat ' + chatId);
} else {
  console.log('❌ DELIVERY FAILED');
  if (!me.ok) console.log('   getMe error:', me.description);
  console.log('   send response:', JSON.stringify(r1.body));
  process.exit(1);
}
