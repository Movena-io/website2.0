"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { Link } from "./router";
import { cx } from "./Ui";

/*
  Cookie banner and Google Analytics, carried over from the old site (website2.0).

  - Google Analytics loads only after the visitor has said yes to statistics.
  - The storage keys are the old site's, so an answer given there still counts and
    nobody is asked twice. The old "marketing" key (Meta Pixel) is no longer read:
    the Pixel is gone.
  - The footer's "Cookie-indstillinger" opens the banner again (COOKIE_SETTINGS_EVENT).
  - Only page views go to Google. Names, phone numbers and emails never do.
*/

const GA_ID = "G-S0J0F29PP9";

export const COOKIE_SETTINGS_EVENT = "cookie-consent-open";
const UPDATE_EVENT = "cookie-consent-update";
const CONSENT_KEY = "cookie-consent";
const STATS_KEY = "cookie-consent-stats";
const MARKETING_KEY = "cookie-consent-marketing";

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage blocked: the answer holds for this page view only.
  }
}

function hasStatsConsent() {
  if (typeof window === "undefined") return false;
  const granular = read(STATS_KEY);
  if (granular !== null) return granular === "true";
  return read(CONSENT_KEY) === "accepted";
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
}

export function GoogleAnalytics() {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const check = () => setConsented(hasStatsConsent());
    check();
    window.addEventListener(UPDATE_EVENT, check);
    return () => window.removeEventListener(UPDATE_EVENT, check);
  }, []);

  if (!consented) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [stats, setStats] = useState(false);

  useEffect(() => {
    setStats(hasStatsConsent());
    if (read(CONSENT_KEY) === null) {
      // A short delay, so the banner doesn't flash in on the first paint.
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const reopen = () => {
      setStats(hasStatsConsent());
      setVisible(true);
      setOpen(true);
    };
    window.addEventListener(COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  // The one place consent is written, so the keys can never disagree.
  const commit = (nextStats: boolean) => {
    const hadStats = hasStatsConsent();
    write(STATS_KEY, String(nextStats));
    write(MARKETING_KEY, "false");
    write(CONSENT_KEY, nextStats ? "accepted" : "declined");
    window.dispatchEvent(new Event(UPDATE_EVENT));
    setVisible(false);
    setOpen(false);
    // A script that has run can't be taken out of the page, so withdrawing
    // consent takes effect on a fresh load.
    if (hadStats && !nextStats) window.location.reload();
  };

  if (!visible) return null;

  return (
    <div className="ck" role="dialog" aria-labelledby="ck-title">
      <h2 id="ck-title" className="ck-title">
        Vi bruger cookies
      </h2>
      <p className="ck-body">
        Nødvendige cookies får siden til at virke. Med dit samtykke bruger vi også Google Analytics til statistik.{" "}
        <Link to="/privatliv">Læs mere</Link>
      </p>

      {open && (
        <div className="ck-rows">
          <div className="ck-row">
            <div>
              <strong>Nødvendige</strong>
              <span>Får siden og formularerne til at virke</span>
            </div>
            <span className="ck-always">Altid aktive</span>
          </div>
          <div className="ck-row">
            <div>
              <strong>Statistik</strong>
              <span>Google Analytics: hvilke sider der bliver brugt</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={stats}
              aria-label="Statistik"
              className={cx("ck-switch", stats && "is-on")}
              onClick={() => setStats((value) => !value)}
            >
              <span />
            </button>
          </div>
        </div>
      )}

      <div className="ck-actions">
        <button type="button" className="ck-btn ck-btn-dark" onClick={() => commit(false)}>
          Kun nødvendige
        </button>
        <button type="button" className="ck-btn ck-btn-primary" onClick={() => commit(true)}>
          Accepter alle
        </button>
      </div>
      <div className="ck-more">
        {open ? (
          <button type="button" className="ck-text" onClick={() => commit(stats)}>
            Gem mine valg
          </button>
        ) : (
          <button type="button" className="ck-text" onClick={() => setOpen(true)}>
            Indstillinger
          </button>
        )}
      </div>
    </div>
  );
}
