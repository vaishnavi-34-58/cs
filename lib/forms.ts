import {
  DEFAULT_PHONE_COUNTRY_ISO,
  formatPhoneToE164,
  validatePhoneForCountry,
} from "./phone";
import { SERVICES } from "./services-data";

export const CONTACT_ENQUIRY_VALUES = [
  "general_information",
  "services",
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
};

export const PARTNER_PATHWAY_VALUES = [
  "direct_project_engagement",
  "vendor_subcontracting",
  "strategic_merger_integration",
] as const;

export type EngagementPathway = (typeof PARTNER_PATHWAY_VALUES)[number];

const PATHWAY_ALIASES: Record<string, EngagementPathway> = {
  direct_project_engagement: "direct_project_engagement",
  direct: "direct_project_engagement",
  vendor_subcontracting: "vendor_subcontracting",
  vendor: "vendor_subcontracting",
  strategic_merger_integration: "strategic_merger_integration",
  strategic: "strategic_merger_integration",
};

export function resolvePartnerInitialValues(params: {
  get?: (name: string) => string | null;
  pathway?: string | string[];
  model?: string | string[];
} | null | undefined): Values {
  if (!params) return {};
  const raw =
    typeof params.get === "function"
      ? (params.get("pathway") ?? params.get("model") ?? "").trim()
      : (readQueryParam(params.pathway) || readQueryParam(params.model));
  const matched = PATHWAY_ALIASES[raw.toLowerCase()];
  return matched ? { model: matched } : {};
}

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

export type SelectOption =
  | string
  | { value: string; label: string; description?: string; badge?: string };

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
  | "radio-cards";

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
  reviewLabel?: string;
  visibleWhen?: (values: Values) => boolean;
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
const URL_RE = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;

export type FieldValue =
  | string
  | boolean
  | string[]
  | File
  | File[]
  | ClientReferenceValue[]
  | null;

export type Values = Record<string, FieldValue>;

export function getOptionValue(opt: SelectOption): string {
  return typeof opt === "string" ? opt : opt.value;
}

export function getOptionLabel(opt: SelectOption): string {
  return typeof opt === "string" ? opt : opt.label;
}

export function getVisibleFields(fields: Field[], values: Values): Field[] {
  return fields.filter((field) => !field.visibleWhen || field.visibleWhen(values));
}

export function extractFilesFromValue(val: FieldValue | undefined): File[] {
  if (!val) return [];
  if (typeof File !== "undefined" && val instanceof File) return [val];
  if (Array.isArray(val)) {
    return val.filter((item): item is File =>
      typeof File !== "undefined"
        ? item instanceof File
        : Boolean(item && typeof item === "object" && "name" in item && "size" in item)
    );
  }
  return [];
}

export function getFileFingerprint(file: File): string {
  return `${file.name}::${file.size}::${file.lastModified}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isAllowedFile(file: File, allowedTypes?: string[]): boolean {
  const nameLower = file.name.toLowerCase();
  const hasAllowedExt = FILE_EXTENSIONS.some((ext) => nameLower.endsWith(ext));
  const accepted = allowedTypes ?? FILE_TYPES;
  if (file.type) {
    if (accepted.includes(file.type)) return true;
    return file.type === "application/octet-stream" && hasAllowedExt;
  }
  return hasAllowedExt;
}

function validateFileList(
  field: Field,
  files: File[],
  cumulativeCount: { total: number }
): string | null {
  if (files.length === 0) return null;
  const maxForField = field.maxFiles ?? (field.multiple ? MAX_FILES_PER_SUBMISSION : 1);
  if (files.length > maxForField) {
    return `Attach up to ${maxForField} file${maxForField === 1 ? "" : "s"} here.`;
  }
  for (const file of files) {
    if (file.size === 0) {
      return `File "${file.name}" is empty.`;
    }
    if (file.size > MAX_FILE) {
      return `Keep "${file.name}" under 5 MB (currently ${formatFileSize(file.size)}).`;
    }
    if (!isAllowedFile(file, field.accept)) {
      return `"${file.name}" must be PDF, PNG, JPG, DOCX, or XLSX.`;
    }
  }
  cumulativeCount.total += files.length;
  if (cumulativeCount.total > MAX_FILES_PER_SUBMISSION) {
    return `Keep total attached documents within ${MAX_FILES_PER_SUBMISSION} per submission.`;
  }
  return null;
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
  const cumulativeFiles = { total: 0 };

  for (const field of fields) {
    if (field.visibleWhen && !field.visibleWhen(values)) {
      continue;
    }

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

    if (field.type === "file") {
      const files = extractFilesFromValue(raw);
      if (field.required && files.length === 0) {
        errors[field.name] = `Attach ${field.label.toLowerCase()}.`;
        continue;
      }
      const fileError = validateFileList(field, files, cumulativeFiles);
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
  if (field.visibleWhen && !field.visibleWhen(values)) return false;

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
  const requiredFields = fields.filter(
    (f) => Boolean(f.required) && (!f.visibleWhen || f.visibleWhen(values))
  );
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

export type PublicFormType =
  | "contact"
  | "partner-application"
  | "strategic-discussion"
  | "privacy-request";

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

function cleanWebsiteUrl(val: FieldValue | undefined): string | null {
  const raw = cleanOptString(val);
  if (!raw) return null;
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
}

function composeBoundedText(
  primary: string,
  sections: Array<{ label: string; value: string | null }>,
  maxLength = 4000
): string {
  const base = primary.trim();
  const extras = sections
    .filter((s): s is { label: string; value: string } => Boolean(s.value))
    .map((s) => `[${s.label}]\n${s.value}`);
  if (extras.length === 0) return base.slice(0, maxLength);
  const combined = base ? `${base}\n\n${extras.join("\n\n")}` : extras.join("\n\n");
  return combined.slice(0, maxLength);
}

/**
 * Maps validated UI form state into the exact strict JSON schema (`additionalProperties: false`)
 * expected by each live FastAPI endpoint.
 */
export function buildSubmissionPayload(
  formType: PublicFormType,
  values: Values,
  documentIds: string[] = []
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
      const companyCountry = normalizeCountryCode(values.country);
      const contactCountry = normalizeCountryCode(
        values.contact_country ?? values.country
      );
      const phoneCountry =
        values.phone_country ?? values.contact_country ?? values.country ?? DEFAULT_PHONE_COUNTRY_ISO;

      const selectedPathway = String(values.model ?? "").trim();
      const pathwayNoteField =
        selectedPathway === "direct_project_engagement"
          ? values.direct_delivery_notes
          : selectedPathway === "vendor_subcontracting"
            ? values.vendor_scope_notes
            : selectedPathway === "strategic_merger_integration"
              ? values.strategic_alignment_notes
              : undefined;

      const clientExperience = composeBoundedText(
        String(values.clients ?? ""),
        [
          {
            label: "Service Portfolio",
            value: cleanOptString(values.servicePortfolio),
          },
          {
            label: "Engagement Model Details",
            value: cleanOptString(pathwayNoteField),
          },
        ],
        4000
      );

      const infrastructureSummary = composeBoundedText(
        String(values.infra ?? ""),
        [
          {
            label: "Technical & Operational Capabilities",
            value: cleanOptString(values.technicalCapabilities),
          },
        ],
        4000
      );

      return {
        full_name: String(values.contact ?? "").trim(),
        designation: String(values.designation ?? "").trim(),
        business_email: String(values.email ?? "").trim(),
        phone: normalizePhoneToE164(values.phone, phoneCountry),
        country: contactCountry,
        company_name: String(values.legalName ?? "").trim(),
        lead_source: "public_website",
        privacy_consent: values.consent === true,
        website: cleanWebsiteUrl(values.website),
        year_established: Number(values.year),
        registered_address: String(values.address ?? "").trim(),
        company_country: companyCountry,
        preferred_engagement_pathway: selectedPathway,
        workforce_range: String(values.workforce ?? "").trim(),
        turnover_range: String(values.turnover ?? "").trim(),
        service_categories: serviceCategories,
        infrastructure_summary: infrastructureSummary,
        client_experience: clientExperience,
        client_references: refs.slice(0, 5).map((r) => ({
          name: r.name.trim(),
          organization: r.organization.trim(),
          contact: r.contact.trim(),
        })),
        document_ids: documentIds,
      };
    }

    case "strategic-discussion": {
      const dialCountry = values.phone_country ?? values.country ?? DEFAULT_PHONE_COUNTRY_ISO;
      return {
        full_name: String(values.contact ?? "").trim(),
        designation: String(values.designation ?? "").trim(),
        business_email: String(values.email ?? "").trim(),
        phone: normalizePhoneToE164(values.phone, dialCountry),
        country: normalizeCountryCode(values.country ?? dialCountry),
        company_name: String(values.company ?? "").trim(),
        lead_source: "public_website",
        privacy_consent: values.consent === true,
        discussion_type: String(values.category ?? "").trim(),
        business_overview: String(values.overview ?? "").trim(),
        confidential_summary: String(values.confidential_summary ?? "").trim(),
        authorized_representative: values.authorized_representative === true,
        document_ids: documentIds,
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
  fallbackFileField?: string
): string | null {
  if (backendKey === "file" || backendKey === "document_ids") {
    return (
      fallbackFileField ??
      (formType === "partner-application" ? "reg" : "brief")
    );
  }

  const shared: Record<string, string> = {
    full_name: "contact",
    designation: "designation",
    business_email: "email",
    phone: "phone",
    privacy_consent: "consent",
    company_name: formType === "partner-application" ? "legalName" : "company",
    country: "country",
  };
  if (shared[backendKey]) return shared[backendKey];

  const byForm: Record<PublicFormType, Record<string, string>> = {
    contact: { enquiry_type: "enquiryType", message: "message" },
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
        const uiKey = mapBackendFieldToUi(formType, candidateKey, fallbackFileField);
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
