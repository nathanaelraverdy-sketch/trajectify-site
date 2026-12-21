// Builds dist-preview/: the site in site/, inside a page that shows it at computer or phone width.
// Usage: node preview.mjs "Ce qui vient de changer". The sign-up form is always disconnected here.
import { execFileSync } from 'node:child_process';
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const env = { ...process.env, GITHUB_REF_NAME: 'apercu', CF_PAGES_BRANCH: '' };
execFileSync(process.execPath, ['build.mjs'], { env, stdio: ['ignore', 'ignore', 'inherit'] });
if (/https?:/.test(readFileSync('dist/assets/config.js', 'utf8'))) throw new Error('The sign-up form is still connected');

rmSync('dist-preview', { recursive: true, force: true });
cpSync('dist', 'dist-preview/site', { recursive: true });
for (const file of ['_headers', 'robots.txt']) rmSync(`dist-preview/site/${file}`);

const escape = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const time = new Date().toLocaleString('fr-BE', { timeZone: 'Europe/Brussels', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
const note = `${escape(process.argv[2] || 'Version de travail')} · ${time}`;
writeFileSync('dist-preview/index.html', readFileSync('preview/index.html', 'utf8').replace('<!--NOTE-->', () => note));
console.log(`dist-preview/ ready: ${note}`);
