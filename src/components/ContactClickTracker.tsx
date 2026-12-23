"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * Records a `contact_click` event whenever a visitor taps a phone, WhatsApp or email link
 * anywhere on the site (header, footer, floating button, mobile bar, contact page…).
 * One listener on the document covers every link, including ones added later.
 */
export function ContactClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const method = href.startsWith("tel:")
        ? "phone"
        : href.startsWith("mailto:")
          ? "email"
          : /(^https?:\/\/)?(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)/.test(href)
            ? "whatsapp"
            : null;
      if (method) track("contact_click", { method, page_path: location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
