import seoRoutesJson from '../data/seoRoutes.json';
import { FAQS } from '../data/sustechsData';
import { PageId } from '../types';

export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  keywords: string;
  heading: string;
  summary: string;
}

const SEO_ROUTES = seoRoutesJson as Record<PageId, RouteSeoEntry>;
const BASE_URL = 'https://sustechs.co.uk';

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string): void {
  let meta = document.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function updateFaqStructuredData(isFaqPage: boolean): void {
  const scriptId = 'sustechs-faq-jsonld';
  const existing = document.getElementById(scriptId);

  if (!isFaqPage) {
    if (existing) existing.remove();
    return;
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const scriptEl = existing || document.createElement('script');
  scriptEl.id = scriptId;
  scriptEl.setAttribute('type', 'application/ld+json');
  scriptEl.textContent = JSON.stringify(faqSchema);
  if (!existing) {
    document.head.appendChild(scriptEl);
  }
}

export function getRouteSeo(page: PageId): RouteSeoEntry {
  return SEO_ROUTES[page] ?? SEO_ROUTES.home;
}

export function applyRouteSeo(page: PageId): RouteSeoEntry {
  const meta = getRouteSeo(page);
  const canonicalUrl = `${BASE_URL}${meta.path}`;

  document.title = meta.title;

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.href = canonicalUrl;
  }

  upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
  upsertMeta('meta[name="keywords"]', 'name', 'keywords', meta.keywords);

  upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  updateFaqStructuredData(page === 'faq');

  return meta;
}
