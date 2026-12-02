export const GA_MEASUREMENT_ID = 'G-S6VWK017H7';
export const CONSENT_STORAGE_KEY = 'sustechs_analytics_consent';

export type ConsentDecision = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getAnalyticsConsent(): ConsentDecision | null {
  try {
    const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (saved === 'granted' || saved === 'denied') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsers
  }
  return null;
}

export function setAnalyticsConsent(decision: ConsentDecision): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, decision);
  } catch {
    // Ignore storage access errors in restricted browsers
  }

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: decision,
    });
  }
}

export function trackPageView(path: string, title?: string): void {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_title: title || document.title,
    page_location: `https://sustechs.co.uk${path}`,
    page_path: path,
  });
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
}
