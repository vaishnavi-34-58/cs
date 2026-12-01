"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getStoredCookieConsent,
  saveCookieConsent,
  type CookieConsentDecision,
} from "@/lib/consent";

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getStoredCookieConsent();
    if (!existing) {
      setVisible(true);
    }
  }, []);

  function handleDecision(decision: CookieConsentDecision) {
    saveCookieConsent(decision);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie Preferences"
      className="fixed bottom-4 left-4 right-4 z-50 sm:left-auto sm:right-6 sm:bottom-6 sm:w-full sm:max-w-md rounded-xl border border-navy/15 bg-white p-5 shadow-elevated"
    >
      <div className="space-y-3">
        <h2 className="font-heading text-base font-bold text-navy">
          Cookie Preferences
        </h2>
        <p className="text-xs sm:text-[13px] leading-relaxed text-navy2">
          We use essential security technologies to support website
          functionality and protect forms from spam. Coral Swift does not
          currently use analytics or advertising tracking cookies.{" "}
          <Link
            href="/cookies"
            className="font-semibold text-magenta underline underline-offset-2 hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            Read our Cookie Policy
          </Link>
          .
        </p>

        <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={() => handleDecision("rejected")}
            className="inline-flex min-h-[40px] w-full sm:w-auto items-center justify-center rounded-lg border border-navy/25 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => handleDecision("accepted")}
            className="inline-flex min-h-[40px] w-full sm:w-auto items-center justify-center rounded-lg bg-navy px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-orange hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
