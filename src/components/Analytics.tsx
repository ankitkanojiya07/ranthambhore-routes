import Script from "next/script";
import { analyticsEnabled, tracking } from "@/data/tracking";
import { ContactClickTracker } from "./ContactClickTracker";

/**
 * Google Tag Manager containers, loaded after the page becomes interactive so they never
 * slow down the first paint. Rendered only on the production site (see analyticsEnabled).
 */
export function Analytics() {
  if (!analyticsEnabled) return null;
  const init = [
    "window.dataLayer=window.dataLayer||[];",
    "window.gtag=function(){window.dataLayer.push(arguments);};",
    "window.gtag('js',new Date());",
    "window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});",
  ].join("");
  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {init}
      </Script>
      {tracking.gtmContainers.map((id) => (
        <Script key={id} id={`gtm-${id}`} src={`https://www.googletagmanager.com/gtm.js?id=${id}`} strategy="afterInteractive" />
      ))}
      <ContactClickTracker />
    </>
  );
}

/** <noscript> fallback for visitors with JavaScript turned off; goes first inside <body>. */
export function AnalyticsNoscript() {
  if (!analyticsEnabled) return null;
  return (
    <>
      {tracking.gtmNoscript.map((id) => (
        <noscript key={id}>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${id}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
        </noscript>
      ))}
    </>
  );
}
