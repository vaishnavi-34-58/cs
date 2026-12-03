export type CountryDialSpec = {
  iso: string;
  flag: string;
  name: string;
  dialCode: string;
  minDigits: number;
  maxDigits: number;
  stripLeadingZero?: boolean;
  placeholder: string;
  groups: readonly number[];
};

/**
 * Curated list of commonly used international business dialing regions,
 * prioritizing major operating hubs with per-country length and formatting rules.
 */
export const COUNTRY_DIAL_SPECS: readonly CountryDialSpec[] = [
  { iso: "IN", flag: "🇮🇳", name: "India", dialCode: "+91", minDigits: 10, maxDigits: 10, stripLeadingZero: true, placeholder: "98765 43210", groups: [5, 5] },
  { iso: "US", flag: "🇺🇸", name: "United States", dialCode: "+1", minDigits: 10, maxDigits: 10, placeholder: "(555) 234-5678", groups: [3, 3, 4] },
  { iso: "GB", flag: "🇬🇧", name: "United Kingdom", dialCode: "+44", minDigits: 10, maxDigits: 11, stripLeadingZero: true, placeholder: "7911 123456", groups: [4, 6, 1] },
  { iso: "CA", flag: "🇨🇦", name: "Canada", dialCode: "+1", minDigits: 10, maxDigits: 10, placeholder: "(416) 555-0192", groups: [3, 3, 4] },
  { iso: "AU", flag: "🇦🇺", name: "Australia", dialCode: "+61", minDigits: 9, maxDigits: 9, stripLeadingZero: true, placeholder: "412 345 678", groups: [3, 3, 3] },
  { iso: "AE", flag: "🇦🇪", name: "UAE", dialCode: "+971", minDigits: 8, maxDigits: 9, stripLeadingZero: true, placeholder: "50 123 4567", groups: [2, 3, 4] },
  { iso: "SG", flag: "🇸🇬", name: "Singapore", dialCode: "+65", minDigits: 8, maxDigits: 8, placeholder: "6123 4567", groups: [4, 4] },
  { iso: "DE", flag: "🇩🇪", name: "Germany", dialCode: "+49", minDigits: 7, maxDigits: 12, stripLeadingZero: true, placeholder: "151 23456789", groups: [3, 4, 5] },
  { iso: "FR", flag: "🇫🇷", name: "France", dialCode: "+33", minDigits: 9, maxDigits: 9, stripLeadingZero: true, placeholder: "6 12 34 56 78", groups: [1, 2, 2, 2, 2] },
];

const SPEC_BY_ISO = new Map<string, CountryDialSpec>(
  COUNTRY_DIAL_SPECS.map((spec) => [spec.iso, spec])
);

export const DEFAULT_PHONE_COUNTRY_ISO = "US";

export function getCountryDialSpec(iso?: string | null): CountryDialSpec {
  const key = (iso ?? "").trim().toUpperCase();
  return SPEC_BY_ISO.get(key) ?? SPEC_BY_ISO.get(DEFAULT_PHONE_COUNTRY_ISO)!;
}

export function filterCountryDialSpecs(query: string): CountryDialSpec[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [...COUNTRY_DIAL_SPECS];
  const digitsQuery = normalized.replace(/\D/g, "");
  return COUNTRY_DIAL_SPECS.filter((spec) => {
    if (spec.name.toLowerCase().includes(normalized)) return true;
    if (spec.iso.toLowerCase().includes(normalized)) return true;
    if (spec.dialCode.includes(normalized)) return true;
    if (digitsQuery && spec.dialCode.slice(1).includes(digitsQuery)) return true;
    return false;
  });
}

function stripLeadingDialOrTrunk(
  raw: string,
  spec: CountryDialSpec
): { subscriberDigits: string; explicitCountryCode: string | null } {
  const trimmed = raw.trim();
  const dialDigits = spec.dialCode.slice(1);

  if (trimmed.startsWith("+") || trimmed.startsWith("00")) {
    const allDigits = trimmed.startsWith("+")
      ? trimmed.slice(1).replace(/\D/g, "")
      : trimmed.slice(2).replace(/\D/g, "");

    if (allDigits.startsWith(dialDigits)) {
      let sub = allDigits.slice(dialDigits.length);
      if (spec.stripLeadingZero && sub.startsWith("0")) {
        sub = sub.slice(1);
      }
      return { subscriberDigits: sub, explicitCountryCode: dialDigits };
    }

    // Match longest known dial code when user explicitly typed another +code
    const sortedSpecs = [...COUNTRY_DIAL_SPECS].sort(
      (a, b) => b.dialCode.length - a.dialCode.length
    );
    const matched = sortedSpecs.find((s) => allDigits.startsWith(s.dialCode.slice(1)));
    if (matched) {
      const codeDigits = matched.dialCode.slice(1);
      let sub = allDigits.slice(codeDigits.length);
      if (matched.stripLeadingZero && sub.startsWith("0")) {
        sub = sub.slice(1);
      }
      return { subscriberDigits: sub, explicitCountryCode: codeDigits };
    }
    return { subscriberDigits: allDigits, explicitCountryCode: "" };
  }

  let digits = trimmed.replace(/\D/g, "");
  if (
    digits.startsWith(dialDigits) &&
    digits.length >= dialDigits.length + spec.minDigits &&
    digits.length <= dialDigits.length + spec.maxDigits + 1
  ) {
    digits = digits.slice(dialDigits.length);
  }
  if (spec.stripLeadingZero && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return { subscriberDigits: digits, explicitCountryCode: null };
}

/**
 * Formats national subscriber digits cleanly for display according to the selected
 * country's grouping rules, while allowing manual international `+` entry verbatim.
 */
export function formatPhoneInputForCountry(rawInput: string, countryIso?: string | null): string {
  const trimmedStart = rawInput.trimStart();
  if (!trimmedStart) return "";
  if (trimmedStart.startsWith("+") || trimmedStart.startsWith("00")) {
    return rawInput.replace(/[^\d+\s\-().]/g, "").slice(0, 30);
  }

  const spec = getCountryDialSpec(countryIso);
  const cleanDigits = rawInput.replace(/\D/g, "").slice(0, Math.max(spec.maxDigits, 12));
  if (!cleanDigits) return "";

  if ((spec.iso === "US" || spec.iso === "CA") && cleanDigits.length > 3) {
    const a = cleanDigits.slice(0, 3);
    const b = cleanDigits.slice(3, 6);
    const c = cleanDigits.slice(6, 10);
    if (cleanDigits.length <= 6) return `(${a}) ${b}`;
    return `(${a}) ${b}-${c}`;
  }

  const parts: string[] = [];
  let cursor = 0;
  for (const size of spec.groups) {
    if (cursor >= cleanDigits.length) break;
    parts.push(cleanDigits.slice(cursor, cursor + size));
    cursor += size;
  }
  if (cursor < cleanDigits.length) {
    parts.push(cleanDigits.slice(cursor));
  }
  return parts.join(" ");
}

/**
 * Dynamically validates a phone number against the active country's digit constraints
 * and ITU E.164 bounds (max 15 total digits).
 */
export function validatePhoneForCountry(
  rawPhone: string,
  countryIso?: string | null
): string | null {
  const phone = rawPhone.trim();
  if (!phone) return null;

  if (!/^\+?[(\d][\d\s\-().]{0,29}$/.test(phone)) {
    return "Enter a valid phone number using digits only.";
  }

  const spec = getCountryDialSpec(countryIso);
  const { subscriberDigits, explicitCountryCode } = stripLeadingDialOrTrunk(phone, spec);

  // If the user explicitly typed a different +prefix than the dropdown country, validate E.164 bounds
  if (explicitCountryCode !== null) {
    const explicitAllDigits = phone.startsWith("+")
      ? phone.slice(1).replace(/\D/g, "")
      : phone.slice(2).replace(/\D/g, "");
    if (explicitAllDigits.length < 7 || explicitAllDigits.length > 15) {
      return "Enter a valid international phone number (7 to 15 digits total).";
    }
    if (explicitCountryCode === spec.dialCode.slice(1)) {
      if (subscriberDigits.length < spec.minDigits || subscriberDigits.length > spec.maxDigits) {
        const expected =
          spec.minDigits === spec.maxDigits
            ? `${spec.minDigits}-digit`
            : `${spec.minDigits}–${spec.maxDigits} digit`;
        return `Enter a valid ${expected} phone number for ${spec.name} (${spec.dialCode}).`;
      }
    }
    return null;
  }

  if (subscriberDigits.length < spec.minDigits || subscriberDigits.length > spec.maxDigits) {
    const expected =
      spec.minDigits === spec.maxDigits
        ? `${spec.minDigits}-digit`
        : `${spec.minDigits}–${spec.maxDigits} digit`;
    return `Enter a valid ${expected} phone number for ${spec.name} (${spec.dialCode}).`;
  }

  const totalE164Digits = spec.dialCode.slice(1).length + subscriberDigits.length;
  if (totalE164Digits > 15) {
    return "Phone number exceeds international 15-digit limit.";
  }

  return null;
}

/**
 * Normalizes any national or international phone input into strict E.164 (+<dial><digits>).
 */
export function formatPhoneToE164(phone: unknown, countryIso?: unknown): string {
  const trimmed = typeof phone === "string" ? phone.trim() : "";
  if (!trimmed) return "";

  if (trimmed.startsWith("+")) {
    return `+${trimmed.slice(1).replace(/\D/g, "")}`;
  }

  if (trimmed.startsWith("00")) {
    return `+${trimmed.slice(2).replace(/\D/g, "")}`;
  }

  const spec = getCountryDialSpec(typeof countryIso === "string" ? countryIso : undefined);
  const { subscriberDigits } = stripLeadingDialOrTrunk(trimmed, spec);
  if (!subscriberDigits) return trimmed;
  return `${spec.dialCode}${subscriberDigits}`;
}
