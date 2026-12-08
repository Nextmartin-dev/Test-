import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = join(__dirname, '..');
const DIST_DIR = join(ROOT_DIR, 'dist');
const SEO_DIST_DIR = join(DIST_DIR, '_seo');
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

const navLinksHtml = Object.values(seoRoutes)
  .map((entry) => `<a href="${escapeAttr(entry.path)}">${escapeHtml(entry.heading)}</a>`)
  .join(' · ');

// Permanent 301 redirects from legacy WordPress URLs indexed by Google Search Console
const LEGACY_REDIRECTS = [
  ['/project/nhs-manchester-ambulance-service', '/solutions/free-cooling'],
  ['/project/moonraker', '/case-studies'],
  ['/project/mr-thomas', '/case-studies'],
  ['/projects', '/case-studies'],
  ['/the-centre', '/about'],
  ['/solutions/energymonitoring', '/solutions/energy-monitoring'],
  ['/solutions/battery-storage-solutions', '/solutions/solar-and-battery'],
  ['/solutions/air-source-heat-pump', '/solutions/heat-pumps'],
  ['/solutions/air-source-heat-pumps', '/solutions/heat-pumps'],
  ['/solutions/ground-source-heat-pump', '/solutions/heat-pumps'],
  ['/solutions/ground-source-heat-pumps', '/solutions/heat-pumps'],
  ['/solutions/advanced-led-lighting', '/solutions/residential-and-commercial-led'],
  ['/solutions/combined-heat-power', '/solutions'],
  ['/solutions/energy-saving-solutions-for-gas', '/solutions/heat-pumps'],
  ['/solutions/eco-insulation-solutions', '/solutions/energy-assessment'],
  ['/contact-us', '/about'],
  ['/about-us', '/about'],
];

const redirectLines = [];
for (const [fromPath, toPath] of LEGACY_REDIRECTS) {
  redirectLines.push(`${fromPath} ${toPath} 301!`);
  redirectLines.push(`${fromPath}/ ${toPath} 301!`);
}

let generatedCount = 0;

for (const meta of Object.values(seoRoutes)) {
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

  const rootFallbackHtml = `<div id="root"><main id="static-seo-shell" style="max-width:800px;margin:2rem auto;padding:1rem;font-family:sans-serif"><h1>${escapeHtml(
    meta.heading
  )}</h1><p>${escapeHtml(
    meta.summary
  )}</p><p>Sustechs · 441 Poole Road, Branksome, Poole, Dorset BH12 1DH · 01202 901110</p><nav aria-label="Site links">${navLinksHtml}</nav></main></div>`;

  html = html.replace(
    /<div id="root">[\s\S]*?<\/main>\s*<\/div>/is,
    rootFallbackHtml
  );

  const cleanRoute = meta.path.replace(/^\/+/, '');
  const outFile = join(SEO_DIST_DIR, `${cleanRoute}.html`);
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, html, 'utf-8');

  const targetRewrite = `/_seo/${cleanRoute}.html`;
  redirectLines.push(`${meta.path} ${targetRewrite} 200`);
  redirectLines.push(`${meta.path}/ ${targetRewrite} 200`);
  generatedCount += 1;
}

// Update dist/_redirects so Netlify serves every route at HTTP 200 directly without 301 folder redirects
redirectLines.push('/* /index.html 200');
writeFileSync(join(DIST_DIR, '_redirects'), `${redirectLines.join('\n')}\n`, 'utf-8');

console.log(
  `Pre-rendered ${generatedCount} SEO route shells in dist/_seo/, added ${LEGACY_REDIRECTS.length * 2} HTTP 301 redirects, and updated dist/_redirects`
);
