// Tracking set-up carried over from the WordPress site (ranthamboreroutes.com), audited 20 Dec 2026.
//
//   GTM-WMGSHDGV  Google Tag Manager container → Google tag for GA4 property G-1HCD5HP5DQ
//   GTM-KZSHF6RL  Google tag container for GA4 property G-JZN2ZC58GG
//                 (Enhanced Measurement: page views, scroll, outbound clicks, site search,
//                  video, form interactions, downloads; linked to Google Ads;
//                  key events: qualify_lead, close_convert_lead, purchase)
//   Search Console: two google-site-verification tokens.
//   No Meta (Facebook) pixel, Microsoft Clarity, TikTok, Pinterest, LinkedIn or Bing tags were found.
//
// Tags, triggers and GA4 settings are managed in tagmanager.google.com / analytics.google.com —
// nothing here needs to change when tags are added inside those containers.

export const tracking = {
  gtmContainers: ["GTM-WMGSHDGV", "GTM-KZSHF6RL"],
  /** Containers that also get the <noscript> iframe (as on the old site). */
  gtmNoscript: ["GTM-WMGSHDGV"],
  googleSiteVerification: ["R45HCDEf6W0UgY50O8GM6ZiKxwDkV0SavgVTdW9uf14", "bgpR_L1HYTwbklc-YtGcTOxVsfxo7Fu5z9HXY_ZFLjs"],
};

/**
 * Tags load only on the live production site, so local development and Vercel preview
 * deployments don't send test visits to Google Analytics. Set ENABLE_ANALYTICS=true to
 * force them on (e.g. to test in Tag Manager preview mode on a local build).
 */
export const analyticsEnabled = process.env.VERCEL_ENV === "production" || process.env.ENABLE_ANALYTICS === "true";
