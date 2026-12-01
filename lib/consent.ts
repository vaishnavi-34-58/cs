export type CookieConsentDecision = "accepted" | "rejected";

export interface StoredCookieConsent {
  decision: CookieConsentDecision;
  timestamp: string;
  policyVersion: string;
}

export const CONSENT_STORAGE_KEY = "coralswift_cookie_consent";
export const CONSENT_POLICY_VERSION = "2026-12";

export function getStoredCookieConsent(): StoredCookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredCookieConsent>;
    if (
      (parsed.decision === "accepted" || parsed.decision === "rejected") &&
      typeof parsed.timestamp === "string" &&
      typeof parsed.policyVersion === "string"
    ) {
      return {
        decision: parsed.decision,
        timestamp: parsed.timestamp,
        policyVersion: parsed.policyVersion,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(
  decision: CookieConsentDecision
): StoredCookieConsent {
  const record: StoredCookieConsent = {
    decision,
    timestamp: new Date().toISOString(),
    policyVersion: CONSENT_POLICY_VERSION,
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Storage may be disabled in restricted browser modes; choice still closes banner for this view.
    }
  }
  return record;
}
