"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONSENT_CHANGED, cookieConsent, safePage, trackContactClick, trackInquiryStart } from "@/lib/inquiry-analytics";

const GA_MEASUREMENT_ID = "G-NFNG4GKSE9";
const DISABLE = `ga-disable-${GA_MEASUREMENT_ID}`;
type AnalyticsWindow = Window & {
  [DISABLE]?: boolean;
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
};

export function GoogleAnalytics() {
  const pathname = usePathname();
  const [hasConsent, setHasConsent] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    function syncConsent() {
      const accepted = cookieConsent() === "accepted";
      setHasConsent(accepted);
      try {
        const analytics = window as AnalyticsWindow;
        analytics[DISABLE] = !accepted;
        if (!accepted) return;
        analytics.dataLayer ??= [];
        // Queue consented events immediately while the external script loads.
        analytics.gtag ??= function () { analytics.dataLayer?.push(arguments); };
        if (!initialized.current) analytics.gtag("js", new Date());
        // Refresh the safe defaults for client navigation without another config/page_view.
        analytics.gtag("set", { ...safePage(), link_url: "" });
        if (initialized.current) return;
        analytics.gtag("config", GA_MEASUREMENT_ID, {
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
        });
        initialized.current = true;
      } catch {
        // Browsers may block analytics.
      }
    }
    syncConsent();
    window.addEventListener(CONSENT_CHANGED, syncConsent);
    window.addEventListener("storage", syncConsent);
    document.addEventListener("click", trackContactClick, true);
    return () => {
      window.removeEventListener(CONSENT_CHANGED, syncConsent);
      window.removeEventListener("storage", syncConsent);
      document.removeEventListener("click", trackContactClick, true);
    };
  }, [pathname]);

  useEffect(() => {
    if (!hasConsent) return;
    document.addEventListener("input", trackInquiryStart, true);
    return () => document.removeEventListener("input", trackInquiryStart, true);
  }, [hasConsent]);

  if (!hasConsent) return null;
  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      strategy="afterInteractive"
      referrerPolicy="no-referrer"
    />
  );
}
