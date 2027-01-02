// Builds dist/: the only folder that is published (GitHub Pages, .github/workflows/pages.yml).
// Only the public pages and assets listed here are copied.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, existsSync, writeFileSync } from 'node:fs';

// The optional feedback, on the last screen, with the buttons to pass on one's own answers (avis/).
// false: the site goes without them and its privacy policy says so.
const FEEDBACK = true;

const FILES = [
  'index.html', 'chiffre.html', 'courbe.html', 'ro.html',
  'mentions-legales.html', 'confidentialite.html', 'legal-notice.html', 'privacy.html',
  'assets/theme.js', 'assets/theme.css',
  'assets/courbe.css', 'assets/legal.css', 'assets/fonts.css',
  'assets/courbe-commun.js', 'assets/sources.js', 'assets/scene.js', 'assets/courbe.js', 'assets/chiffre.js',
  'assets/redirect.js', 'assets/retenir.js', 'assets/retenir.css',
  'assets/trajectify-logo.svg', 'assets/apercu-lien.png',
  'assets/fonts/InterTight-var.woff2', 'assets/fonts/OFL-InterTight.txt',
  'public-extra/_headers:_headers', 'public-extra/robots.txt:robots.txt',
];
if (FEEDBACK) FILES.push('avis/avis.js:assets/avis.js', 'avis/avis.css:assets/avis.css');

// Apart from the published titles of the studies and one sentence of "About the study", the public site names no medicine. It collects nothing and sends nothing.
const FORBIDDEN = [
  [/s[ée]maglutide|tirz[ée]patide|liraglutide|orforglipron|wegovy|ozempic|mounjaro|zepbound|saxenda|GLP.?1|\bSTEP 1\b/i, 'medicine or trial name'],
  [/Monitra/i, 'name that must not appear'],
  [/<form(?! method="dialog")|<input|<textarea|<select/i, 'form'],
  [/\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|\bimport\(|new Image\b|script\.google/, 'network request'],
  [/<(?:script|img|iframe|source)\b[^>]*\ssrc=["']?(?:https?:)?\/\/|<link rel=["']?(?:stylesheet|preload|icon)\b[^>]*href=["']?(?:https?:)?\/\/|url\(["']?(?:https?:)?\/\//i, 'file loaded from another site'],
];

// What each rule looks at: everything, apart from four things wanted here
// The demonstration (demo/) sends the feedback, on the visitor's action only, to the team's own table: that single request is allowed, any other is refused
const DESTINATION = 'https://script.google.com/macros/s/AKfycbwual8CaDVKshc01wcPcaS-I9ZmHpNtVHd7m79NEBSssSEN5NtL04q7KVMxlKD_TaaZfQ/exec';
const withoutFeedback = text => text.replace(`const DESTINATION = '${DESTINATION}'`, '').replace('await fetch(DESTINATION, ', '');
const checked = (path, reason, text) => (
  // The feedback screen may have text fields
  path === 'avis/avis.js' && reason === 'form' ? text.replaceAll('<textarea', '')
  // The number version has one field, for a number that stays on the page
  : path === 'chiffre.html' && reason === 'form' ? text.replace('<input id="number" type="text" inputmode="decimal"', '')
  // The list of studies keeps their published titles, which may name medicines
  : ['assets/scene.js', 'assets/sources.js'].includes(path) && reason === 'medicine or trial name' ? text.replace(/\barticle: '[^'\n]*'/g, '')
    // and "About the study" names the two it covers, once in each language
    .replace('deux médicaments, le sémaglutide et le tirzépatide', '').replace('two medications, semaglutide and tirzepatide', '')
  : text);

rmSync('dist', { recursive: true, force: true });
const published = new Set(FILES.map(entry => entry.split(':')[1] || entry));
const problems = [];
for (const entry of FILES) {
  const [src, dest = src] = entry.split(':');
  if (!existsSync(src)) throw new Error(`Missing file: ${src}`);
  if (/\.(html|js|css|svg)$/.test(src)) {
    const text = readFileSync(src, 'utf8');
    for (const [pattern, reason] of FORBIDDEN) {
      const found = checked(src, reason, text).match(pattern);
      if (found) problems.push(`${src}: ${reason} (${found[0]})`);
    }
    if (src.endsWith('.css') && text.split('{').length !== text.split('}').length) problems.push(`${src}: a brace is missing`);
    if (src.endsWith('.html')) for (const [, target] of text.matchAll(/\s(?:href|src)=["']([^"'#?:]+)(?:[?#][^"']*)?["']/g)) {
      if (!published.has(target)) problems.push(`${src}: link to ${target}, which is not published`);
    }
  }
  mkdirSync(`dist/${dest}`.replace(/\/[^/]*$/, ''), { recursive: true });
  cpSync(src, `dist/${dest}`);
}
if (FEEDBACK && !problems.length) {
  const { adapt } = await import('./avis/pages.mjs');
  try { adapt(path => readFileSync(`dist/${path}`, 'utf8'), (path, text) => {
    for (const [pattern, reason] of FORBIDDEN) if (pattern.test(checked(path, reason, text))) problems.push(`${path} with the feedback: ${reason}`);
    writeFileSync(`dist/${path}`, text);
  }); } catch (e) { problems.push(e.message); }
}
// demo/: the interactive demonstration shown outside the public site, published as it is. Nothing on the public site leads to it.
// Only the rules about requests to other places apply. No competition may be named in it: the same address is given to all of them.
// charmhealth/ and pitchfest/: the addresses already given out. They only lead to demo/.
for (const copy of ['demo', 'pitchfest', 'charmhealth']) {
  cpSync(copy, `dist/${copy}`, { recursive: true });
  for (const file of readdirSync(copy, { recursive: true })) {
    if (!/\.(html|js|css|vtt)$/.test(file)) continue;
    const raw = readFileSync(`${copy}/${file}`, 'utf8'), text = copy === 'demo' && file === 'index.html' ? withoutFeedback(raw) : raw;
    for (const [pattern, reason] of FORBIDDEN.slice(3)) if (pattern.test(text)) problems.push(`${copy}/${file}: ${reason}`);
    if (/charm ?health|pitch ?fest/i.test(text.replace(/base64,[^)"']*/g, ''))) problems.push(`${copy}/${file}: a competition is named`);
  }
}
if (problems.length) {
  rmSync('dist', { recursive: true, force: true });
  throw new Error(`Not published:\n- ${problems.join('\n- ')}`);
}
console.log(`dist/ ready: ${FILES.length} files published:`);
for (const dest of published) console.log('  ' + dest);
console.log('  demo/, and the older addresses that lead to it');
console.log('Nothing else is published.');
