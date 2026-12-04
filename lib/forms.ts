import {
  DEFAULT_PHONE_COUNTRY_ISO,
  formatPhoneToE164,
  validatePhoneForCountry,
} from "./phone";
import { SERVICES } from "./services-data";

export const CONTACT_ENQUIRY_VALUES = [
  "general_information",
  "services",
  "other",
] as const;

export type ContactEnquiryValue = (typeof CONTACT_ENQUIRY_VALUES)[number];

export const GENERAL_MULTIPLE_SOLUTIONS = "General / Multiple Solutions";

const ENQUIRY_ALIASES: Record<string, ContactEnquiryValue> = {
  general_information: "general_information",
  general: "general_information",
  general_enquiry: "general_information",
  services: "services",
  service: "services",
  solution: "services",
  solutions: "services",
  other: "other",
  collaborate: "other",
  collaboration: "other",
  partner: "other",
  partnerships: "other",
};

const TOPIC_TO_SOLUTION: Record<string, string> = {
  erp_implementation: "ERP Solutions",
  web_app_development: "Web Applications and Business Portals",
  custom_software: "Custom Software Development",
  cloud_infrastructure: "Cloud and Infrastructure",
  testing_maintenance: "Software Testing and Maintenance",
  medical_coding_billing: "Medical Coding and Billing",
  healthcare_support: "Healthcare Support",
  document_processing: "Data Entry and Document Processing",
  banking_kyc: "Banking KYC Operations",
  mortgage_processing: "Mortgage Operations",
  mutual_fund_operations: "Mutual Fund Operations",
  back_office: "Back Office Support",
};

function readQueryParam(
  raw: string | string[] | null | undefined
): string {
  const first = Array.isArray(raw) ? raw[0] : raw;
  return typeof first === "string" ? first.trim() : "";
}

function matchSolutionOption(candidate: string): string | null {
  if (!candidate) return null;
  const lower = candidate.toLowerCase();

  if (lower === GENERAL_MULTIPLE_SOLUTIONS.toLowerCase()) {
    return GENERAL_MULTIPLE_SOLUTIONS;
  }

  const fromTopic = TOPIC_TO_SOLUTION[lower];
  if (fromTopic) return fromTopic;

  for (const svc of SERVICES) {
    if (
      svc.title.toLowerCase() === lower ||
      svc.slug.toLowerCase() === lower
    ) {
      return svc.title;
    }
  }

  return null;
}

/**
 * Resolves initial Contact Us form dropdown values from URL query parameters
 * while falling back safely to valid options when direct or unknown parameters are passed.
 */
export function resolveContactInitialValues(params: {
  get?: (name: string) => string | null;
  enquiry?: string | string[];
  enquiryType?: string | string[];
  solution?: string | string[];
  service?: string | string[];
  topic?: string | string[];
} | null | undefined): Values {
  const read = (key: "enquiry" | "enquiryType" | "solution" | "service" | "topic") => {
    if (!params) return "";
    if (typeof params.get === "function") {
      return (params.get(key) ?? "").trim();
    }
    return readQueryParam(params[key]);
  };

  const rawSolution =
    read("solution") || read("service") || read("topic");
  const matchedSolution = matchSolutionOption(rawSolution);

  const rawEnquiry = (read("enquiry") || read("enquiryType")).toLowerCase();
  const mappedEnquiry = ENQUIRY_ALIASES[rawEnquiry];

  let enquiryType: ContactEnquiryValue = "general_information";
  if (mappedEnquiry) {
    enquiryType = mappedEnquiry;
  } else if (matchedSolution) {
    enquiryType = "services";
  }

  return matchedSolution
    ? { enquiryType, solutionInterest: matchedSolution }
    : { enquiryType };
}

export function buildContactHref({
  enquiry,
  solution,
  topic,
}: {
  enquiry?: ContactEnquiryValue;
  solution?: string;
  topic?: string;
} = {}): string {
  const sp = new URLSearchParams();
  if (enquiry) sp.set("enquiry", enquiry);
  if (topic) sp.set("topic", topic);
  if (solution) sp.set("solution", solution);
  const qs = sp.toString();
  return qs ? `/contact?${qs}` : "/contact";
}

export type SelectOption = string | { value: string; label: string };

export interface FormCategory {
  id: string;
  label: string;
  subtitle: string;
  value?: string;
  href?: string;
}

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "url"
  | "number"
  | "textarea"
  | "select"
  | "checkbox"
  | "checkbox-group";

export type Field = {
  name: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  options?: readonly SelectOption[];
  help?: string;
  placeholder?: string;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  allowFreeEmail?: boolean;
  span?: 1 | 2;
  section?: string;
  sectionDescription?: string;
  reviewLabel?: string;
};

export type Step = {
  title: string;
  subtitle?: string;
  description?: string;
  fields: Field[];
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_RE = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;

export type FieldValue = string | boolean | string[] | null;

export type Values = Record<string, FieldValue>;

export function getOptionValue(opt: SelectOption): string {
  return typeof opt === "string" ? opt : opt.value;
}

export function getOptionLabel(opt: SelectOption): string {
  return typeof opt === "string" ? opt : opt.label;
}

export function resolveOptionLabel(
  options: readonly SelectOption[] | undefined,
  value: string
): string {
  if (!options) return value;
  const match = options.find((opt) => getOptionValue(opt) === value);
  return match ? getOptionLabel(match) : value;
}

export function validate(fields: Field[], values: Values): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const field of fields) {
    const raw = values[field.name];

    if (field.type === "checkbox-group") {
      const selected = Array.isArray(raw) ? (raw as string[]) : [];
      if (field.required && selected.length === 0) {
        errors[field.name] = `Select at least one ${field.label.toLowerCase()}.`;
      } else if (field.max !== undefined && selected.length > field.max) {
        errors[field.name] = `Select up to ${field.max} items.`;
      }
      continue;
    }

    const isEmpty =
      raw === undefined ||
      raw === null ||
      raw === false ||
      (typeof raw === "string" && raw.trim() === "");

    if (field.required && isEmpty) {
      errors[field.name] =
        field.type === "checkbox"
          ? "You need to agree to continue."
          : `Enter ${field.label.toLowerCase()}.`;
      continue;
    }

    if (isEmpty) continue;

    if (typeof raw === "string") {
      const trimmedLen = raw.trim().length;
      if (field.minLength && trimmedLen < field.minLength) {
        errors[field.name] = `Enter at least ${field.minLength} characters.`;
        continue;
      }
      if (field.maxLength && trimmedLen > field.maxLength) {
        errors[field.name] = `Keep within ${field.maxLength} characters (currently ${trimmedLen}).`;
        continue;
      }
    }

    if (field.type === "number") {
      const num = Number(raw);
      if (!Number.isInteger(num)) {
        errors[field.name] = `Enter a valid whole number for ${field.label.toLowerCase()}.`;
        continue;
      }
      if (field.min !== undefined && num < field.min) {
        errors[field.name] = `Value must be ${field.min} or later.`;
        continue;
      }
      if (field.max !== undefined && num > field.max) {
        errors[field.name] = `Value cannot exceed ${field.max}.`;
        continue;
      }
    }

    if (field.type === "email") {
      const email = String(raw).trim();
      if (email.length > 254) {
        errors[field.name] = "Email address must be 254 characters or fewer.";
      } else if (!EMAIL_RE.test(email)) {
        errors[field.name] = "Enter a valid email address, like name@example.com.";
      }
    }

    if (field.type === "tel") {
      const countryIso =
        (values[`${field.name}_country`] as string | undefined) ||
        (values.country as string | undefined) ||
        DEFAULT_PHONE_COUNTRY_ISO;
      const phoneErr = validatePhoneForCountry(String(raw), countryIso);
      if (phoneErr) {
        errors[field.name] = phoneErr;
      }
    }

    if (field.type === "url") {
      const url = String(raw).trim();
      if (!URL_RE.test(url)) {
        errors[field.name] = "Enter a valid website address, such as https://company.com.";
      }
    }
  }

  return errors;
}

export function isFieldValidAndCompleted(
  field: Field,
  values: Values
): boolean {
  if (!field.required) return false;

  const raw = values[field.name];
  if (raw === undefined || raw === null || raw === false) return false;
  if (typeof raw === "string" && raw.trim() === "") return false;
  if (Array.isArray(raw) && raw.length === 0) return false;

  const fieldErrors = validate([field], values);
  return !fieldErrors[field.name];
}

export function calculateFormProgress(
  fields: Field[],
  values: Values
): {
  percentage: number;
  completedRequired: number;
  totalRequired: number;
} {
  const requiredFields = fields.filter((f) => Boolean(f.required));
  const totalRequired = requiredFields.length;

  if (totalRequired === 0) {
    return { percentage: 100, completedRequired: 0, totalRequired: 0 };
  }

  let completedRequired = 0;
  for (const field of requiredFields) {
    if (isFieldValidAndCompleted(field, values)) {
      completedRequired += 1;
    }
  }

  const percentage = Math.round((completedRequired / totalRequired) * 100);
  return { percentage, completedRequired, totalRequired };
}

export function validateNewsletterSubscription(
  email: string,
  consent: boolean
): { email?: string; consent?: string } {
  const errors: { email?: string; consent?: string } = {};
  const trimmed = email.trim();
  if (!trimmed) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_RE.test(trimmed)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!consent) {
    errors.consent = "You need to agree to receive updates.";
  }
  return errors;
}

export function validateNewsletterUnsubscribe(
  email: string,
  token: string
): { email?: string; token?: string } {
  const errors: { email?: string; token?: string } = {};
  const trimmedEmail = email.trim();
  const trimmedToken = token.trim();
  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_RE.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!trimmedToken) {
    errors.token = "Unsubscribe token is required.";
  }
  return errors;
}

export type PublicFormType = "contact" | "privacy-request";

/**
 * Normalizes user-submitted or pre-selected country inputs to an official 2-letter ISO 3166-1 alpha-2 code.
 */
export function normalizeCountryCode(country: unknown): string {
  if (typeof country !== "string") return DEFAULT_PHONE_COUNTRY_ISO;
  const trimmed = country.trim();
  if (trimmed.length === 2 && /^[a-zA-Z]{2}$/.test(trimmed)) {
    return trimmed.toUpperCase();
  }

  const lower = trimmed.toLowerCase();
  const map: Record<string, string> = {
    "united states": "US",
    "united states of america": "US",
    usa: "US",
    india: "IN",
    "united kingdom": "GB",
    uk: "GB",
    "great britain": "GB",
    canada: "CA",
    australia: "AU",
    singapore: "SG",
    "united arab emirates": "AE",
    uae: "AE",
    germany: "DE",
    france: "FR",
    netherlands: "NL",
    ireland: "IE",
    switzerland: "CH",
    japan: "JP",
    austria: "AT",
    bahrain: "BH",
    belgium: "BE",
    brazil: "BR",
    denmark: "DK",
    spain: "ES",
    finland: "FI",
    "hong kong": "HK",
    "hong kong sar": "HK",
    israel: "IL",
    italy: "IT",
    malaysia: "MY",
    mexico: "MX",
    "new zealand": "NZ",
    norway: "NO",
    philippines: "PH",
    poland: "PL",
    qatar: "QA",
    "saudi arabia": "SA",
    "south africa": "ZA",
    "south korea": "KR",
    sweden: "SE",
  };
  if (map[lower]) return map[lower];

  return DEFAULT_PHONE_COUNTRY_ISO;
}

/**
 * Normalizes phone numbers to standard international E.164 format (+<calling_code><subscriber_digits>).
 */
export function normalizePhoneToE164(phone: unknown, countryIso?: unknown): string {
  return formatPhoneToE164(
    phone,
    typeof countryIso === "string" ? normalizeCountryCode(countryIso) : DEFAULT_PHONE_COUNTRY_ISO
  );
}

function cleanOptString(val: FieldValue | undefined): string | null {
  if (typeof val !== "string") return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Maps validated UI form state into the exact strict JSON schema (`additionalProperties: false`)
 * expected by each remaining live FastAPI endpoint.
 */
export function buildSubmissionPayload(
  formType: PublicFormType,
  values: Values
): Record<string, unknown> {
  switch (formType) {
    case "contact": {
      const dialCountry = values.phone_country ?? values.country ?? DEFAULT_PHONE_COUNTRY_ISO;
      const combinedName = [values.firstName, values.lastName]
        .filter((v): v is string => typeof v === "string" && v.trim().length > 0)
        .map((v) => v.trim())
        .join(" ");
      const fullName = combinedName || String(values.contact ?? "").trim();
      const rawMessage = String(values.message ?? "").trim();
      const solutionInterest = cleanOptString(values.solutionInterest);
      const enrichedMessage = solutionInterest
        ? `Solution area: ${solutionInterest}\n\n${rawMessage}`
        : rawMessage;
      return {
        full_name: fullName,
        designation: cleanOptString(values.designation),
        business_email: String(values.email ?? "").trim(),
        phone: normalizePhoneToE164(values.phone, dialCountry),
        country: normalizeCountryCode(values.country ?? dialCountry),
        company_name: cleanOptString(values.company),
        lead_source: "public_website",
        privacy_consent: values.consent === true,
        enquiry_type: String(values.enquiryType ?? "general_information"),
        message: enrichedMessage,
      };
    }

    case "privacy-request":
      return {
        email: String(values.email ?? "").trim(),
        kind: String(values.kind ?? "access").trim(),
        details: cleanOptString(values.details),
      };
  }
}

export function validatePrivacyVerifyToken(token: string): string | null {
  const trimmed = token.trim();
  if (!trimmed) return "Enter the single-use verification token from your email.";
  if (trimmed.length < 10) return "Verification token must be at least 10 characters.";
  if (trimmed.length > 200) return "Verification token must be 200 characters or fewer.";
  return null;
}

export function buildPrivacyVerifyPayload(token: string): { token: string } {
  return { token: token.trim() };
}

export type ParsedBackendError = {
  summaryMessage: string;
  code?: string;
  fieldErrors: Record<string, string>;
};

function mapBackendFieldToUi(
  formType: PublicFormType,
  backendKey: string
): string | null {
  const shared: Record<string, string> = {
    full_name: "contact",
    designation: "designation",
    business_email: "email",
    phone: "phone",
    privacy_consent: "consent",
    company_name: "company",
    country: "country",
  };
  if (shared[backendKey]) return shared[backendKey];

  const byForm: Record<PublicFormType, Record<string, string>> = {
    contact: { enquiry_type: "enquiryType", message: "message" },
    "privacy-request": { email: "email", kind: "kind", details: "details" },
  };

  return byForm[formType][backendKey] ?? null;
}

/**
 * Parses live backend `ErrorResponse` and FastAPI `HTTPValidationError` payloads into
 * user-friendly alert summaries and field-level error highlights while preserving inputs.
 */
export function parseBackendFormError(
  formType: PublicFormType,
  payload: unknown,
  httpStatus: number
): ParsedBackendError {
  const fieldErrors: Record<string, string> = {};
  let summaryMessage = "";
  let code: string | undefined;

  if (payload && typeof payload === "object") {
    const rec = payload as {
      message?: unknown;
      error?: { code?: unknown; details?: unknown };
      detail?: unknown;
    };

    if (typeof rec.error?.code === "string" && rec.error.code.trim()) {
      code = rec.error.code.trim();
    }

    const rawItems: unknown[] = [];
    if (Array.isArray(rec.error?.details)) rawItems.push(...rec.error.details);
    if (Array.isArray(rec.detail)) rawItems.push(...rec.detail);

    for (const item of rawItems) {
      if (!item || typeof item !== "object") continue;
      const entry = item as {
        loc?: unknown;
        field?: unknown;
        msg?: unknown;
        message?: unknown;
      };
      const msg =
        typeof entry.msg === "string"
          ? entry.msg
          : typeof entry.message === "string"
            ? entry.message
            : "";
      if (!msg) continue;

      const locArr = Array.isArray(entry.loc)
        ? entry.loc.filter((x): x is string | number => typeof x === "string" || typeof x === "number")
        : [];
      const locKey = locArr.find(
        (part) =>
          typeof part === "string" &&
          part !== "body" &&
          part !== "query" &&
          part !== "header" &&
          part !== "path"
      ) as string | undefined;
      const candidateKey =
        typeof entry.field === "string" ? entry.field : locKey ?? "";

      if (candidateKey) {
        const uiKey = mapBackendFieldToUi(formType, candidateKey);
        if (uiKey && !fieldErrors[uiKey]) {
          fieldErrors[uiKey] = msg;
        }
      }

      if (!summaryMessage) summaryMessage = msg;
    }

    const serverMessage =
      typeof rec.message === "string" && rec.message.trim().length > 0
        ? rec.message.trim()
        : "";

    if (code === "BOT_CHECK_FAILED") {
      summaryMessage =
        serverMessage && !/bot check failed/i.test(serverMessage)
          ? `${serverMessage} Please complete the verification and try again.`
          : "Please complete the verification and try again.";
    } else if (serverMessage) {
      summaryMessage = code ? `${serverMessage} (${code})` : serverMessage;
    }
  }

  if (!summaryMessage) {
    if (code === "BOT_CHECK_FAILED" || (httpStatus === 403 && !code)) {
      summaryMessage = "Please complete the verification and try again.";
    } else if (httpStatus === 403) {
      summaryMessage = code ? `Access forbidden (${code}).` : "Access forbidden (HTTP 403).";
    } else if (httpStatus === 409) {
      summaryMessage = "A conflicting or duplicate submission was detected. Review your details or wait briefly before retrying.";
    } else if (httpStatus === 429) {
      summaryMessage = "Too many requests were received from your connection. Please wait a moment and try again.";
    } else if (httpStatus === 503) {
      summaryMessage = "Submission service is temporarily unavailable. Your answers remain preserved.";
    } else {
      summaryMessage = `Request failed with HTTP ${httpStatus}.`;
    }
  } else if (httpStatus === 429 && !/wait|rate|many/i.test(summaryMessage)) {
    summaryMessage = `${summaryMessage} Wait a moment before retrying.`;
  }

  return { summaryMessage, code, fieldErrors };
}
