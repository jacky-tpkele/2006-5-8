"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { chooseConsent, cookieConsent, CONSENT_CHANGED } from "@/lib/inquiry-analytics";
import styles from "./CookieConsent.module.css";

export function CookieConsent() {
  const t = useTranslations("cookies");
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const sync = () => setShowBanner(!cookieConsent());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(CONSENT_CHANGED, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(CONSENT_CHANGED, sync);
    };
  }, []);

  const handleAccept = () => {
    chooseConsent("accepted");
    setShowBanner(false);
  };

  const handleReject = () => {
    chooseConsent("rejected");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className={styles.banner}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.icon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" fill="currentColor" />
              <circle cx="12" cy="6" r="1.5" fill="currentColor" />
              <circle cx="6" cy="9" r="1.5" fill="currentColor" />
              <circle cx="18" cy="9" r="1.5" fill="currentColor" />
              <circle cx="7" cy="16" r="1.5" fill="currentColor" />
              <circle cx="17" cy="16" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <div className={styles.text}>
            <strong>{t("title")}</strong>
            <p>
              {t("message")}{" "}
              <Link href="/privacy-policy" className={styles.link}>
                {t("privacyLink")}
              </Link>
            </p>
          </div>
        </div>
        <div className={styles.actions}>
          <button onClick={handleReject} className={styles.btnReject}>
            {t("reject")}
          </button>
          <button onClick={handleAccept} className={styles.btnAccept}>
            {t("accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
