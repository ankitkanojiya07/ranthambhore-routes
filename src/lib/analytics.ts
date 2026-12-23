// Send events to Google Analytics / Tag Manager from the browser.
//
// Each event is sent twice, in the two forms the containers understand:
//   gtag("event", …)        → read directly by the GA4 Google tags (G-1HCD5HP5DQ, G-JZN2ZC58GG)
//   dataLayer.push({event}) → available as a Custom Event trigger inside Google Tag Manager
// The two forms don't double count: GA4 tags only process the gtag form.

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined" || !window.dataLayer) return; // tags not loaded (dev / preview)
  window.gtag?.("event", event, params);
  window.dataLayer.push({ event: `rr_${event}`, ...params });
}
