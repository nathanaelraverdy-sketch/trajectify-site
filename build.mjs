// Builds dist/: the only folder Cloudflare Pages publishes (build command "npm run build", output "dist").
// Only the public pages and assets listed here are copied. E-mail tools, the Google script, archives
// and notes are never published.
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';

const FILES = [
  'index.html', 'chiffre.html', 'courbe.html', 'beta.html',
  'mentions-legales.html', 'confidentialite.html', 'legal-notice.html', 'privacy.html',
  'assets/theme.js', 'assets/theme.css',
  'assets/courbe.css', 'assets/legal.css', 'assets/fonts.css', 'assets/beta.css',
  'assets/courbe-commun.js', 'assets/scene.js', 'assets/courbe.js', 'assets/chiffre.js', 'assets/chiffres-reco.js',
  'assets/redirect.js', 'assets/quiz.js', 'assets/quiz-start.js',
  'assets/demo.js', 'assets/site.js', 'assets/i18n.js', 'assets/molecule.js', 'assets/config.js',
  'assets/vendor/three-0.170.0.module.min.js', 'assets/vendor/three-0.170.0.LICENSE.txt',
  'assets/trajectify-logo.svg', 'assets/og-image.png',
  ...[
    'fr-clair-historique', 'fr-sombre-historique', 'fr-clair-etude', 'fr-sombre-etude',
    'fr-clair-courbe', 'fr-sombre-courbe', 'fr-clair-pdf', 'fr-sombre-pdf',
  ].flatMap(screen => [402, 804, 1206].map(width => `assets/iphone/${screen}-${width}.webp`)),
  'assets/fonts/Inter-var.woff2', 'assets/fonts/OFL-Inter.txt',
  'assets/fonts/InterTight-var.woff2', 'assets/fonts/OFL-InterTight.txt',
  'public-extra/_headers:_headers', 'public-extra/robots.txt:robots.txt',
];

rmSync('dist', { recursive: true, force: true });
for (const entry of FILES) {
  const [src, dest = src] = entry.split(':');
  if (!existsSync(src)) throw new Error(`Missing file: ${src}`);
  mkdirSync(`dist/${dest}`.replace(/\/[^/]*$/, ''), { recursive: true });
  cpSync(src, `dist/${dest}`);
}
console.log(`dist/ ready: ${FILES.length} files published:`);
for (const entry of FILES) console.log('  ' + (entry.split(':')[1] || entry));
console.log('Nothing else is published (no conformite/, archives/, emails/, google/, notes).');
