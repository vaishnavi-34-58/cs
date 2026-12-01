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
  | "file"
  | "checkbox"
  | "checkbox-group"
  | "references"
  | "slot";

export type EvidenceCategory =
  | "registration_proof"
  | "operating_history"
  | "employee_strength"
  | "financial_statements"
  | "service_portfolio"
  | "infrastructure_summary"
  | "client_references";

export type UploadPurpose =
  | "project_attachment"
  | "partner_evidence"
  | "strategic_attachment";

export type ClientReferenceValue = {
  name: string;
  organization: string;
  contact: string;
};

export type MeetingSlotValue = {
  date: string;
  startTime: string;
  endTime: string;
};

export type Field = {
  name: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  options?: readonly SelectOption[];
  help?: string;
  placeholder?: string;
  accept?: string[];
  multiple?: boolean;
  maxFiles?: number;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  allowFreeEmail?: boolean;
  evidenceCategory?: EvidenceCategory;
  span?: 1 | 2;
  section?: string;
  sectionDescription?: string;
  layout?: "default" | "compact";
  collapsibleLabel?: string;
  reviewLabel?: string;
};

export type Step = {
  title: string;
  subtitle?: string;
  description?: string;
  fields: Field[];
};

export const MAX_FILE = 5 * 1024 * 1024;
export const MAX_FILES_PER_SUBMISSION = 20;
export const FILE_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/jpg",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];
export const FILE_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg", ".docx", ".xlsx"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^\+?[0-9][0-9\s\-().]{5,29}$/;
const URL_RE = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

export type FieldValue =
  | string
  | boolean
  | File
  | File[]
  | string[]
  | ClientReferenceValue[]
  | MeetingSlotValue
  | null;

export type Values = Record<string, FieldValue>;

function isAcceptedFile(file: File): boolean {
  if (file.type && FILE_TYPES.includes(file.type.toLowerCase())) {
    return true;
  }
  const lowerName = file.name.toLowerCase();
  return FILE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
}

export function extractFilesFromValue(val: FieldValue | undefined): File[] {
  if (!val) return [];
  if (val instanceof File) return [val];
  if (Array.isArray(val)) {
    return val.filter((item): item is File => item instanceof File);
  }
  return [];
}

export function getFileFingerprint(file: File): string {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

export function countAttachedFiles(fields: Field[], values: Values): number {
  return fields
    .filter((f) => f.type === "file")
    .reduce((sum, f) => sum + extractFilesFromValue(values[f.name]).length, 0);
}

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

function validateFileList(
  field: Field,
  files: File[],
  totalFilesInForm: number
): string | null {
  if (files.length === 0) return null;

  const fieldCap = field.maxFiles ?? (field.multiple ? MAX_FILES_PER_SUBMISSION : 1);
  if (files.length > fieldCap) {
    return `Attach up to ${fieldCap} file${fieldCap === 1 ? "" : "s"} in ${field.label.toLowerCase()}.`;
  }
  if (totalFilesInForm > MAX_FILES_PER_SUBMISSION) {
    return `Up to ${MAX_FILES_PER_SUBMISSION} files total can be attached per submission (currently ${totalFilesInForm}).`;
  }

  for (const file of files) {
    if (file.size === 0) {
      return `"${file.name}" is empty (0 bytes). Choose a non-empty file.`;
    }
    if (!isAcceptedFile(file)) {
      return "Upload a PDF, PNG, JPG, DOCX, or XLSX file.";
    }
    if (file.size > MAX_FILE) {
      return "File is larger than 5 MB. Upload a smaller file.";
    }
  }
  return null;
}

export function validate(fields: Field[], values: Values): Record<string, string> {
  const errors: Record<string, string> = {};
  const seenSlots = new Set<string>();
  const totalFiles = countAttachedFiles(fields, values);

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

    if (field.type === "references") {
      const refs = Array.isArray(raw) ? (raw as ClientReferenceValue[]) : [];
      const firstTwoValid =
        refs.length >= 2 &&
        refs
          .slice(0, 2)
          .every(
            (r) =>
              r &&
              r.name.trim().length > 0 &&
              r.organization.trim().length > 0 &&
              r.contact.trim().length > 0
          );
      if (field.required && !firstTwoValid) {
        errors[field.name] =
          "Provide name, organization, and contact details for two client references.";
        continue;
      }

      const maxRefs = field.max ?? 5;
      if (refs.length > maxRefs) {
        errors[field.name] = `Provide up to ${maxRefs} client references.`;
        continue;
      }

      let refDetailError = "";
      refs.forEach((r, idx) => {
        if (!r || refDetailError) return;
        const nameLen = r.name.trim().length;
        const orgLen = r.organization.trim().length;
        const contactLen = r.contact.trim().length;
        const hasAny = nameLen > 0 || orgLen > 0 || contactLen > 0;
        const hasAll = nameLen > 0 && orgLen > 0 && contactLen > 0;

        if (idx >= 2 && hasAny && !hasAll) {
          refDetailError = `Complete all fields for Client Reference ${idx + 1} or remove it.`;
        } else if (nameLen > 150) {
          refDetailError = `Reference ${idx + 1} contact name must be 150 characters or fewer.`;
        } else if (orgLen > 200) {
          refDetailError = `Reference ${idx + 1} organization must be 200 characters or fewer.`;
        } else if (contactLen > 200) {
          refDetailError = `Reference ${idx + 1} email or phone must be 200 characters or fewer.`;
        }
      });
      if (refDetailError) {
        errors[field.name] = refDetailError;
      }
      continue;
    }

    if (field.type === "slot") {
      const slot = raw as MeetingSlotValue | null | undefined;
      const hasAny =
        Boolean(slot?.date) || Boolean(slot?.startTime) || Boolean(slot?.endTime);
      const hasAll =
        Boolean(slot?.date) && Boolean(slot?.startTime) && Boolean(slot?.endTime);
      if ((field.required && !hasAll) || (hasAny && !hasAll)) {
        errors[field.name] = "Select date, start time, and end time.";
      } else if (hasAll && slot) {
        if (!DATE_RE.test(slot.date) || !TIME_RE.test(slot.startTime) || !TIME_RE.test(slot.endTime)) {
          errors[field.name] = "Use a valid date and 24-hour UTC time.";
        } else if (slot.startTime >= slot.endTime) {
          errors[field.name] = "End time must be after start time.";
        } else {
          const slotKey = `${slot.date}|${slot.startTime}|${slot.endTime}`;
          if (seenSlots.has(slotKey)) {
            errors[field.name] = "Choose a distinct time window different from your other slot.";
          } else {
            seenSlots.add(slotKey);
          }
        }
      }
      continue;
    }

    if (field.type === "file") {
      const files = extractFilesFromValue(raw);
      if (field.required && files.length === 0) {
        errors[field.name] = `Attach ${field.label.toLowerCase()}.`;
        continue;
      }
      const fileError = validateFileList(field, files, totalFiles);
      if (fileError) {
        errors[field.name] = fileError;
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
      const phone = String(raw).trim();
      const digitsOnly = phone.replace(/\D/g, "");
      if (
        phone.length > 30 ||
        !PHONE_CHARS_RE.test(phone) ||
        digitsOnly.length < 7 ||
        digitsOnly.length > 15
      ) {
        errors[field.name] =
          "Enter a valid phone number, with country code if outside your own country.";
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

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Checks whether a single required form field is currently valid and satisfied.
 * Rules:
 * - Empty strings, whitespace-only, null, undefined, false -> false
 * - Evaluates full type-specific validation (email, tel, url, number, date/time slot, files, checkbox-group, references)
 * - Returns true only when the field has actual valid data with no validation errors
 */
export function isFieldValidAndCompleted(
  field: Field,
  values: Values
): boolean {
  if (!field.required) return false;

  const raw = values[field.name];

  // 1. Untouched / empty checks
  if (raw === undefined || raw === null || raw === false) return false;
  if (typeof raw === "string" && raw.trim() === "") return false;
  if (Array.isArray(raw) && raw.length === 0) return false;

  // 2. Validate this single field using the validation engine
  const fieldErrors = validate([field], values);
  return !fieldErrors[field.name];
}

/**
 * Calculates the exact data-driven completion percentage for any form.
 *
 * Rules:
 * - Completely empty form = 0%.
 * - Uses valid completed required fields divided by total required fields.
 * - Formula: (Valid Completed Required Fields / Total Required Fields) * 100
 * - Rounded to an integer.
 * - Optional fields do not affect completion.
 * - Navigating between steps does NOT change completion percentage.
 * - Clearing a field reduces percentage.
 * - All required fields valid = 100%.
 */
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

/**
 * Client-side validation helper for newsletter subscription.
 */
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

/**
 * Client-side validation helper for newsletter unsubscribe.
 */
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

export type PublicFormType =
  | "contact"
  | "project-enquiry"
  | "partner-application"
  | "strategic-discussion"
  | "meeting-request"
  | "privacy-request";

/**
 * Normalizes user-submitted or pre-selected country inputs to an official 2-letter ISO 3166-1 alpha-2 code.
 */
export function normalizeCountryCode(country: unknown): string {
  if (typeof country !== "string") return "US";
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

  return "US";
}

/**
 * Normalizes phone numbers to standard international E.164 format (+<calling_code><subscriber_digits>).
 */
export function normalizePhoneToE164(phone: unknown, countryIso?: unknown): string {
  const trimmed = typeof phone === "string" ? phone.trim() : "";
  if (!trimmed) return "";

  if (trimmed.startsWith("+")) {
    return `+${trimmed.slice(1).replace(/\D/g, "")}`;
  }

  if (trimmed.startsWith("00")) {
    return `+${trimmed.slice(2).replace(/\D/g, "")}`;
  }

  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return trimmed;

  const callingCodes: Record<string, string> = {
    US: "1",
    CA: "1",
    IN: "91",
    GB: "44",
    AU: "61",
    SG: "65",
    AE: "971",
    DE: "49",
    FR: "33",
    NL: "31",
    IE: "353",
    CH: "41",
    JP: "81",
    AT: "43",
    BH: "973",
    BE: "32",
    BR: "55",
    DK: "45",
    ES: "34",
    FI: "358",
    HK: "852",
    IL: "972",
    IT: "39",
    MY: "60",
    MX: "52",
    NZ: "64",
    NO: "47",
    PH: "63",
    PL: "48",
    QA: "974",
    SA: "966",
    ZA: "27",
    KR: "82",
    SE: "46",
  };

  const iso = normalizeCountryCode(countryIso);
  const callingCode = callingCodes[iso];

  if (callingCode) {
    if (digits.startsWith(callingCode) && digits.length > callingCode.length + 6) {
      return `+${digits}`;
    }
    const subscriber = digits.startsWith("0") ? digits.slice(1) : digits;
    return `+${callingCode}${subscriber}`;
  }

  return `+${digits}`;
}

function cleanOptString(val: FieldValue | undefined): string | null {
  if (typeof val !== "string") return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function toIsoSlot(slot: MeetingSlotValue | undefined | null): {
  start: string;
  end: string;
} | null {
  if (!slot?.date || !slot?.startTime || !slot?.endTime) return null;
  return {
    start: `${slot.date}T${slot.startTime}:00Z`,
    end: `${slot.date}T${slot.endTime}:00Z`,
  };
}

/**
 * Maps validated UI form state into the exact strict JSON schema (`additionalProperties: false`)
 * expected by each live FastAPI endpoint on `https://coralswift-backend.onrender.com`.
 */
export function buildSubmissionPayload(
  formType: PublicFormType,
  values: Values,
  documentIds: string[] = []
): Record<string, unknown> {
  switch (formType) {
    case "contact":
      return {
        full_name: String(values.contact ?? "").trim(),
        designation: cleanOptString(values.designation),
        business_email: String(values.email ?? "").trim(),
        phone: normalizePhoneToE164(values.phone, values.country),
        country: normalizeCountryCode(values.country),
        company_name: cleanOptString(values.company),
        lead_source: "public_website",
        privacy_consent: values.consent === true,
        enquiry_type: String(values.enquiryType ?? "general_information"),
        message: String(values.message ?? "").trim(),
      };

    case "project-enquiry":
      return {
        full_name: String(values.contact ?? "").trim(),
        designation: cleanOptString(values.designation),
        business_email: String(values.email ?? "").trim(),
        phone: normalizePhoneToE164(values.phone, values.country),
        country: normalizeCountryCode(values.country),
        company_name: String(values.company ?? "").trim(),
        lead_source: "public_website",
        privacy_consent: values.consent === true,
        project_category: String(values.project_category ?? "").trim(),
        requirement_summary: String(values.requirements ?? "").trim(),
        scope: String(values.scope ?? "").trim(),
        expected_timeline: String(values.expected_timeline ?? "").trim(),
        estimated_volume: cleanOptString(values.estimated_volume),
        geography: String(values.geography ?? "").trim(),
        security_constraints: cleanOptString(values.security_constraints),
        document_ids: documentIds,
      };

    case "partner-application": {
      const refs = Array.isArray(values.client_references)
        ? (values.client_references as ClientReferenceValue[]).filter(
            (r) =>
              r &&
              r.name.trim() !== "" &&
              r.organization.trim() !== "" &&
              r.contact.trim() !== ""
          )
        : [];
      const serviceCategories = Array.isArray(values.service_categories)
        ? (values.service_categories as string[])
        : [];

      return {
        full_name: String(values.contact ?? "").trim(),
        designation: String(values.designation ?? "").trim(),
        business_email: String(values.email ?? "").trim(),
        phone: normalizePhoneToE164(
          values.phone,
          values.contact_country ?? values.country
        ),
        country: normalizeCountryCode(values.contact_country ?? values.country),
        company_name: String(values.legalName ?? "").trim(),
        lead_source: "public_website",
        privacy_consent: values.consent === true,
        website: cleanOptString(values.website),
        year_established: Number(values.year),
        registered_address: String(values.address ?? "").trim(),
        company_country: normalizeCountryCode(values.country),
        preferred_engagement_pathway: String(values.model ?? "").trim(),
        workforce_range: String(values.workforce ?? "").trim(),
        turnover_range: String(values.turnover ?? "").trim(),
        service_categories: serviceCategories,
        infrastructure_summary: String(values.infra ?? "").trim(),
        client_experience: String(values.clients ?? "").trim(),
        client_references: refs.slice(0, 5).map((r) => ({
          name: r.name.trim(),
          organization: r.organization.trim(),
          contact: r.contact.trim(),
        })),
        document_ids: documentIds,
      };
    }

    case "strategic-discussion":
      return {
        full_name: String(values.contact ?? "").trim(),
        designation: String(values.designation ?? "").trim(),
        business_email: String(values.email ?? "").trim(),
        phone: normalizePhoneToE164(values.phone, values.country),
        country: normalizeCountryCode(values.country),
        company_name: String(values.company ?? "").trim(),
        lead_source: "public_website",
        privacy_consent: values.consent === true,
        discussion_type: String(values.category ?? "").trim(),
        business_overview: String(values.overview ?? "").trim(),
        confidential_summary: String(values.confidential_summary ?? "").trim(),
        authorized_representative: values.authorized_representative === true,
        document_ids: documentIds,
      };

    case "meeting-request": {
      const slots = [
        toIsoSlot(values.slot1 as MeetingSlotValue | undefined),
        toIsoSlot(values.slot2 as MeetingSlotValue | undefined),
        toIsoSlot(values.slot3 as MeetingSlotValue | undefined),
      ].filter((s): s is { start: string; end: string } => s !== null);

      return {
        full_name: String(values.contact ?? "").trim(),
        designation: cleanOptString(values.designation),
        business_email: String(values.email ?? "").trim(),
        phone: normalizePhoneToE164(values.phone, values.country),
        country: normalizeCountryCode(values.country),
        company_name: cleanOptString(values.company),
        lead_source: "public_website",
        privacy_consent: values.consent === true,
        purpose: String(values.purpose ?? "").trim(),
        preferred_slots: slots,
        timezone: String(values.timezone ?? "America/New_York").trim(),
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
  backendKey: string,
  loc: Array<string | number>,
  fallbackFileField?: string
): string | null {
  if (backendKey === "file" || backendKey === "document_ids") {
    return fallbackFileField ?? (formType === "partner-application" ? "reg" : "brief");
  }
  if (backendKey === "preferred_slots") {
    const slotIdx = typeof loc.find((part) => typeof part === "number") === "number"
      ? (loc.find((part) => typeof part === "number") as number)
      : 0;
    return slotIdx === 2 ? "slot3" : slotIdx === 1 ? "slot2" : "slot1";
  }

  const shared: Record<string, string> = {
    full_name: "contact",
    designation: "designation",
    business_email: "email",
    phone: "phone",
    privacy_consent: "consent",
    company_name: formType === "partner-application" ? "legalName" : "company",
    country: formType === "partner-application" ? "contact_country" : "country",
  };
  if (shared[backendKey]) return shared[backendKey];

  const byForm: Record<PublicFormType, Record<string, string>> = {
    contact: { enquiry_type: "enquiryType", message: "message" },
    "project-enquiry": {
      project_category: "project_category",
      requirement_summary: "requirements",
      scope: "scope",
      expected_timeline: "expected_timeline",
      estimated_volume: "estimated_volume",
      geography: "geography",
      security_constraints: "security_constraints",
    },
    "partner-application": {
      website: "website",
      year_established: "year",
      registered_address: "address",
      company_country: "country",
      preferred_engagement_pathway: "model",
      workforce_range: "workforce",
      turnover_range: "turnover",
      service_categories: "service_categories",
      infrastructure_summary: "infra",
      client_experience: "clients",
      client_references: "client_references",
    },
    "strategic-discussion": {
      discussion_type: "category",
      business_overview: "overview",
      confidential_summary: "confidential_summary",
      authorized_representative: "authorized_representative",
    },
    "meeting-request": { purpose: "purpose", timezone: "timezone" },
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
  httpStatus: number,
  fallbackFileField?: string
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
        const uiKey = mapBackendFieldToUi(
          formType,
          candidateKey,
          locArr,
          fallbackFileField
        );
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
    } else if (httpStatus === 413) {
      summaryMessage = "The selected attachment exceeds the server size limit (max 5 MB per file).";
    } else if (httpStatus === 415) {
      summaryMessage = "Unsupported file type rejected by server. Upload a PDF, PNG, JPG, DOCX, or XLSX document.";
    } else if (httpStatus === 429) {
      summaryMessage = "Too many requests were received from your connection. Please wait a moment and try again.";
    } else if (httpStatus === 503) {
      summaryMessage = "Submission storage or verification service is temporarily unavailable. Your answers remain preserved.";
    } else {
      summaryMessage = `Request failed with HTTP ${httpStatus}.`;
    }
  } else if (httpStatus === 429 && !/wait|rate|many/i.test(summaryMessage)) {
    summaryMessage = `${summaryMessage} Wait a moment before retrying.`;
  }

  return { summaryMessage, code, fieldErrors };
}

/**
 * Formats a UTC meeting window into a human-readable local equivalent in any IANA timezone
 * so international callers can verify cross-border timing without mental UTC conversion.
 */
export function formatSlotInTimezone(
  slot: MeetingSlotValue | null | undefined,
  timeZone: string
): string | null {
  if (!slot?.date || !slot?.startTime || !slot?.endTime) return null;
  if (!DATE_RE.test(slot.date) || !TIME_RE.test(slot.startTime) || !TIME_RE.test(slot.endTime)) {
    return null;
  }
  const startDt = new Date(`${slot.date}T${slot.startTime}:00Z`);
  const endDt = new Date(`${slot.date}T${slot.endTime}:00Z`);
  if (Number.isNaN(startDt.getTime()) || Number.isNaN(endDt.getTime())) return null;

  try {
    const dayFmt = new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    const timeFmt = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    return `${dayFmt.format(startDt)} · ${timeFmt.format(startDt)} – ${timeFmt.format(endDt)}`;
  } catch {
    return null;
  }
}

export function addMinutesToUtcTime(startTime: string, minutesToAdd: number): string | null {
  if (!TIME_RE.test(startTime)) return null;
  const [hh, mm] = startTime.split(":").map(Number);
  const total = hh * 60 + mm + minutesToAdd;
  if (total <= 0 || total >= 24 * 60) return null;
  const nextH = String(Math.floor(total / 60)).padStart(2, "0");
  const nextM = String(total % 60).padStart(2, "0");
  return `${nextH}:${nextM}`;
}
