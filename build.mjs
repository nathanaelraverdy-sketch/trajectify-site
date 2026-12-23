// Builds dist/: the only folder that is published (GitHub Pages, .github/workflows/pages.yml).
// Only the public pages and assets listed here are copied. E-mail tools, the Google script, archives
// and notes are never published.
// "npm run build:test" builds the user test version instead: the same site, plus the optional feedback screen of
// mode-test/ and a privacy policy that describes it. It is never the version that GitHub Pages publishes.
import { cpSync, mkdirSync, readFileSync, rmSync, existsSync, writeFileSync } from 'node:fs';

const TEST = process.argv.includes('--test');
if (TEST && process.env.GITHUB_ACTIONS) throw new Error('The user test version is never published by GitHub Pages');

const FILES = [
  'index.html', 'chiffre.html', 'courbe.html',
  'mentions-legales.html', 'confidentialite.html', 'legal-notice.html', 'privacy.html',
  'assets/theme.js', 'assets/theme.css',
  'assets/courbe.css', 'assets/legal.css', 'assets/fonts.css',
  'assets/courbe-commun.js', 'assets/scene.js', 'assets/courbe.js', 'assets/chiffre.js', 'assets/chiffres-reco.js',
  'assets/redirect.js', 'assets/quiz.js', 'assets/retenir.js', 'assets/retenir.css',
  'assets/trajectify-logo.svg', 'assets/og-image.png',
  'assets/fonts/InterTight-var.woff2', 'assets/fonts/OFL-InterTight.txt',
  'public-extra/_headers:_headers', 'public-extra/robots.txt:robots.txt',
];
if (TEST) FILES.push('mode-test/avis.js:assets/avis.js', 'mode-test/avis.css:assets/avis.css');

// The public site names no medicine, collects nothing and sends nothing.
const FORBIDDEN = [
  [/s[ée]maglutide|tirz[ée]patide|liraglutide|orforglipron|wegovy|ozempic|mounjaro|zepbound|saxenda|GLP.?1|\bSTEP 1\b/i, 'medicine or trial name'],
  [/Monitra/i, 'name that must not appear'],
  [/<form(?! method="dialog")|<input|<textarea|<select/i, 'form'],
  [/\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|\bimport\(|new Image\b|script\.google/, 'network request'],
  [/<(?:script|img|iframe|source)\b[^>]*\ssrc=["']?(?:https?:)?\/\/|<link rel=["']?(?:stylesheet|preload|icon)\b[^>]*href=["']?(?:https?:)?\/\/|url\(["']?(?:https?:)?\/\//i, 'file loaded from another site'],
];

rmSync('dist', { recursive: true, force: true });
const published = new Set(FILES.map(entry => entry.split(':')[1] || entry));
const problems = [];
for (const entry of FILES) {
  const [src, dest = src] = entry.split(':');
  if (!existsSync(src)) throw new Error(`Missing file: ${src}`);
  if (/\.(html|js|css|svg)$/.test(src)) {
    const text = readFileSync(src, 'utf8');
    for (const [pattern, reason] of FORBIDDEN) {
      if (reason === 'form' && src === 'mode-test/avis.js') continue;   // its text fields; every other rule applies
      const found = text.match(pattern);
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
if (TEST && !problems.length) {
  const { adapt } = await import('./mode-test/pages.mjs');
  try { adapt(path => readFileSync(`dist/${path}`, 'utf8'), (path, text) => writeFileSync(`dist/${path}`, text)); } catch (e) { problems.push(e.message); }
}
if (problems.length) {
  rmSync('dist', { recursive: true, force: true });
  throw new Error(`Not published:\n- ${problems.join('\n- ')}`);
}
console.log(`dist/ ready${TEST ? ' (USER TEST VERSION, not for the public site)' : ''}: ${FILES.length} files published:`);
for (const dest of published) console.log('  ' + dest);
console.log('Nothing else is published (no conformite/, archives/, emails/, google/, notes).');
