import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = join(__dirname, '..');
const DIST_DIR = join(ROOT_DIR, 'dist');
const BASE_URL = 'https://sustechs.co.uk';

const seoRoutes = JSON.parse(
  readFileSync(join(ROOT_DIR, 'src/data/seoRoutes.json'), 'utf-8')
);
const templateHtml = readFileSync(join(DIST_DIR, 'index.html'), 'utf-8');

function escapeAttr(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMetaContent(html, selectorAttr, selectorVal, newContent) {
  const escapedVal = escapeAttr(newContent);
  const pattern = new RegExp(
    `(<meta[^>]*${selectorAttr}=["']${selectorVal}["'][^>]*content=["'])([^"']*)(["'][^>]*>)`,
    'is'
  );
  if (pattern.test(html)) {
    return html.replace(pattern, `$1${escapedVal}$3`);
  }
  const reversePattern = new RegExp(
    `(<meta[^>]*content=["'])([^"']*)(["'][^>]*${selectorAttr}=["']${selectorVal}["'][^>]*>)`,
    'is'
  );
  return html.replace(reversePattern, `$1${escapedVal}$3`);
}

let generatedCount = 0;

for (const [pageId, meta] of Object.entries(seoRoutes)) {
  if (meta.path === '/') continue;

  const canonicalUrl = `${BASE_URL}${meta.path}`;
  let html = templateHtml;

  html = html.replace(/<title>.*?<\/title>/is, `<title>${escapeHtml(meta.title)}</title>`);
  html = html.replace(
    /(<link[^>]*rel=["']canonical["'][^>]*href=["'])([^"']*)(["'][^>]*>)/is,
    `$1${escapeAttr(canonicalUrl)}$3`
  );

  html = replaceMetaContent(html, 'name', 'description', meta.description);
  html = replaceMetaContent(html, 'name', 'keywords', meta.keywords);
  html = replaceMetaContent(html, 'property', 'og:title', meta.title);
  html = replaceMetaContent(html, 'property', 'og:description', meta.description);
  html = replaceMetaContent(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaContent(html, 'name', 'twitter:title', meta.title);
  html = replaceMetaContent(html, 'name', 'twitter:description', meta.description);

  const noscriptBlock = `    <noscript><main style="max-width:800px;margin:2rem auto;padding:1rem;font-family:sans-serif"><h1>${escapeHtml(meta.heading)}</h1><p>${escapeHtml(meta.summary)}</p><p>Sustechs · 441 Poole Road, Branksome, Poole, Dorset BH12 1DH · 01202 901110 · <a href="/">Home</a> · <a href="/solutions">Solutions</a> · <a href="/case-studies">Case Studies</a> · <a href="/about">About</a> · <a href="/accreditations">Accreditations</a> · <a href="/faq">FAQ</a></p></main></noscript>`;
  html = html.replace('</body>', `${noscriptBlock}\n  </body>`);

  const routeDir = join(DIST_DIR, meta.path.replace(/^\/+/, ''));
  mkdirSync(routeDir, { recursive: true });
  writeFileSync(join(routeDir, 'index.html'), html, 'utf-8');
  generatedCount += 1;
}

console.log(`Pre-rendered SEO route shells for ${generatedCount} routes in dist/`);
