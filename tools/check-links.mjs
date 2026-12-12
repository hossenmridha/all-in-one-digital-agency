// Verifies every internal link/asset reference resolves to a real file.
// Handles clean URLs: /about must resolve to about.html on disk (Vercel cleanUrls).
import { readFileSync, existsSync } from 'fs';
import { readdirSync } from 'fs';

const files = readdirSync('.').filter(f => f.endsWith('.html'));
let bad = 0;
const re = /(?:href|src)="([^"#]+)(?:#[^"]*)?"/g;
for (const f of files) {
  const html = readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
  for (const m of html.matchAll(re)) {
    const url = m[1];
    if (url.startsWith('http') || url.startsWith('mailto:') || url.startsWith('tel:') || url.startsWith('data:')) continue;
    const clean = url.split('?')[0];
    if (!clean) continue; // "./"
    const hit = existsSync(clean) || existsSync(clean + '.html') || existsSync(clean + '/index.html');
    if (!hit) {
      console.log('BROKEN in', f, '->', url);
      bad++;
    }
  }
}
console.log(bad === 0 ? 'ALL LINKS OK ✓ (' + files.length + ' pages)' : bad + ' broken links');
