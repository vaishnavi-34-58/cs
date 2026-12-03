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
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const existing = getStoredCookieConsent();
    if (!existing) {
      setVisible(true);
    }
  }, []);

  function handleDecision(decision: CookieConsentDecision) {
    saveCookieConsent(decision);
    setSettingsOpen(false);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie Preferences"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-navy/15 bg-white shadow-[0_-8px_30px_rgba(8,11,46,0.08)]"
    >
      <div className="shell py-4 sm:py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <p className="max-w-3xl text-xs leading-relaxed text-navy2 sm:text-[13px]">
            Coral Swift uses cookies and similar technologies to maintain
            website functionality, understand site usage and improve your
            browsing experience. You can manage your preferences or review our{" "}
            <Link
              href="/cookies"
              className="font-semibold text-navy underline underline-offset-2 transition-colors hover:text-[#D8561A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
            >
              Cookie Policy
            </Link>
            .
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 lg:shrink-0">
            <button
              type="button"
              aria-expanded={settingsOpen}
              onClick={() => setSettingsOpen((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center justify-center rounded border border-navy/25 bg-white px-4 py-2 text-xs font-semibold text-[#080B2E] transition-colors hover:border-navy hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-[13px]"
            >
              Cookie Settings
            </button>

            <button
              type="button"
              onClick={() => handleDecision("rejected")}
              className="inline-flex min-h-[40px] items-center justify-center rounded bg-[#080B2E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-[13px]"
            >
              Reject All
            </button>

            <button
              type="button"
              onClick={() => handleDecision("accepted")}
              className="inline-flex min-h-[40px] items-center justify-center rounded bg-[#080B2E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange sm:text-[13px]"
            >
              Accept All
            </button>
          </div>
        </div>

        {settingsOpen && (
          <div className="mt-4 border-t border-navy/10 pt-3.5 text-xs leading-relaxed text-navy2">
            <p className="font-semibold text-navy">Cookie Preference Summary</p>
            <p className="mt-1">
              Strictly necessary security verification (Cloudflare Turnstile on
              interactive forms) remains active when submitting forms. Optional
              analytics and non-essential storage remain disabled unless you
              select <span className="font-semibold text-navy">Accept All</span>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
