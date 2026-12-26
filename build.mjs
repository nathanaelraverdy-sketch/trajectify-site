// Builds dist/: the only folder that is published (GitHub Pages, .github/workflows/pages.yml).
// Only the public pages and assets listed here are copied.
import { cpSync, mkdirSync, readFileSync, rmSync, existsSync, writeFileSync } from 'node:fs';

// The optional feedback, on the last screen, with the buttons to pass on one's own answers (avis/).
// false: the site goes without them and its privacy policy says so.
const FEEDBACK = true;

const FILES = [
  'index.html', 'chiffre.html', 'courbe.html',
  'mentions-legales.html', 'confidentialite.html', 'legal-notice.html', 'privacy.html', 'mentiuni-legale.html', 'confidentialitate.html',
  'assets/theme.js', 'assets/theme.css',
  'assets/courbe.css', 'assets/legal.css', 'assets/fonts.css',
  'assets/courbe-commun.js', 'assets/sources.js', 'assets/scene.js', 'assets/courbe.js', 'assets/chiffre.js',
  'assets/redirect.js', 'assets/retenir.js', 'assets/retenir.css',
  'assets/trajectify-logo.svg', 'assets/apercu-lien.png', 'assets/apercu-lien-ro.png',
  'assets/fonts/InterTight-var.woff2', 'assets/fonts/InterTight-ro.woff2', 'assets/fonts/OFL-InterTight.txt',
  'public-extra/_headers:_headers', 'public-extra/robots.txt:robots.txt',
];
if (FEEDBACK) FILES.push('avis/avis.js:assets/avis.js', 'avis/avis.css:assets/avis.css');

// Apart from the published titles of the studies and one sentence of "About the study", the public site names no medicine. It collects nothing and sends nothing.
const FORBIDDEN = [
  [/s[ée]maglutid|tirz[ée]patid|liraglutid|orforglipron|wegovy|ozempic|mounjaro|zepbound|saxenda|GLP.?1|\bSTEP 1\b/i, 'medicine or trial name'],
  [/Monitra/i, 'name that must not appear'],
  [/<form(?! method="dialog")|<input|<textarea|<select/i, 'form'],
  [/\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|\bimport\(|new Image\b|script\.google/, 'network request'],
  [/<(?:script|img|iframe|source)\b[^>]*\ssrc=["']?(?:https?:)?\/\/|<link rel=["']?(?:stylesheet|preload|icon)\b[^>]*href=["']?(?:https?:)?\/\/|url\(["']?(?:https?:)?\/\//i, 'file loaded from another site'],
];

// What each rule looks at: everything, apart from four things wanted here
const checked = (path, reason, text) => (
  // The feedback screen may have text fields
  path === 'avis/avis.js' && reason === 'form' ? text.replaceAll('<textarea', '')
  // The number version has one field, for a number that stays on the page
  : path === 'chiffre.html' && reason === 'form' ? text.replace('<input id="number" type="text" inputmode="decimal"', '')
  // The list of studies keeps their published titles, which may name medicines
  : ['assets/scene.js', 'assets/sources.js'].includes(path) && reason === 'medicine or trial name' ? text.replace(/\barticle: '[^'\n]*'/g, '')
    // and "About the study" names the two it covers, once in each language
    .replace('deux médicaments, le sémaglutide et le tirzépatide', '').replace('two medications, semaglutide and tirzepatide', '').replace('două medicamente, semaglutida și tirzepatida', '')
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
// ro.html: the home page at an address of its own in Romanian, so that a link sent by message shows its preview in Romanian too.
// The page is index.html, whole: only what the apps and browsers read before the texts are written changes
const ROMANIAN = [
  ['<html lang="fr">', '<html lang="ro">'],
  ['<title>Le test de la courbe - Trajectify</title>', '<title>Testul curbei - Trajectify</title>'],
  ['Explorez les différentes évolutions du poids après le début d’un médicament pour perdre du poids. Aucune donnée de santé demandée.', 'Explorați modurile diferite în care poate evolua greutatea după începerea unui tratament medicamentos pentru slăbire. Nu se cer date de sănătate.'],
  ['content="fr_FR"', 'content="ro_RO"'],
  ['Et si le poids n’évoluait pas de la même façon pour tout le monde ?', 'Și dacă greutatea nu ar evolua la fel pentru toată lumea?'],
  ['Imaginer. Découvrir. Comprendre. Une expérience éducative. Aucune donnée de santé demandée.', 'Imaginați-vă. Descoperiți. Înțelegeți. O experiență educativă. Nu se cer date de sănătate.'],
  ['<meta property="og:url" content="https://nathanaelraverdy-sketch.github.io/trajectify-site/">', '<meta property="og:url" content="https://nathanaelraverdy-sketch.github.io/trajectify-site/ro.html">'],
  ['assets/apercu-lien.png', 'assets/apercu-lien-ro.png'],
  ['Le logo de Trajectify. Imaginer. Découvrir. Comprendre.', 'Logoul Trajectify. Imaginați-vă. Descoperiți. Înțelegeți.'],
  ['<link rel="canonical" href="https://nathanaelraverdy-sketch.github.io/trajectify-site/">', '<link rel="canonical" href="https://nathanaelraverdy-sketch.github.io/trajectify-site/ro.html">'],
];
if (!problems.length) {
  writeFileSync('dist/ro.html', ROMANIAN.reduce((text, [from, to]) => {
    if (text.split(from).length !== 2) problems.push(`ro.html: text to adapt not found once: ${from}`);
    return text.replace(from, () => to);
  }, readFileSync('dist/index.html', 'utf8')));
  published.add('ro.html');
}
if (problems.length) {
  rmSync('dist', { recursive: true, force: true });
  throw new Error(`Not published:\n- ${problems.join('\n- ')}`);
}
console.log(`dist/ ready: ${published.size} files published:`);
for (const dest of published) console.log('  ' + dest);
console.log('Nothing else is published.');
