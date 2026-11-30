import { describe, expect, it } from "vitest";
import {
  MAX_FILE,
  MAX_FILES_PER_SUBMISSION,
  type Field,
  addMinutesToUtcTime,
  buildPrivacyVerifyPayload,
  buildSubmissionPayload,
  formatFileSize,
  formatSlotInTimezone,
  normalizeCountryCode,
  normalizePhoneToE164,
  parseBackendFormError,
  validate,
  validatePrivacyVerifyToken,
  calculateFormProgress,
  validateNewsletterSubscription,
  validateNewsletterUnsubscribe,
} from "./forms";

describe("validate()", () => {
  const fields: Field[] = [
    { name: "company", label: "Company name", required: true, maxLength: 200 },
    { name: "email", label: "Business email", type: "email", required: true },
    { name: "phone", label: "Phone number", type: "tel", required: true },
    { name: "website", label: "Corporate website", type: "url" },
    { name: "year", label: "Year established", type: "number", min: 1800, max: 2026 },
    { name: "doc", label: "Registration proof", type: "file" },
    {
      name: "service_categories",
      label: "Service categories",
      type: "checkbox-group",
      required: true,
      options: [{ value: "erp", label: "ERP Solutions" }],
    },
    {
      name: "client_references",
      label: "Client references",
      type: "references",
      max: 5,
      required: true,
    },
    { name: "consent", label: "Consent", type: "checkbox", required: true },
  ];

  it("requires mandatory fields, checkbox groups, references, and consent", () => {
    const errors = validate(fields, {});
    expect(errors.company).toBe("Enter company name.");
    expect(errors.email).toBe("Enter business email.");
    expect(errors.phone).toBe("Enter phone number.");
    expect(errors.service_categories).toContain("Select at least one");
    expect(errors.client_references).toContain("two client references");
    expect(errors.consent).toBe("You need to agree to continue.");
  });

  it("enforces maxLength, allows both personal and business email domains, and checks phone constraints", () => {
    for (const domain of ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "company.com"]) {
      expect(
        validate([{ name: "email", label: "Business email", type: "email", required: true }], {
          email: `user@${domain}`,
        }).email
      ).toBeUndefined();
    }
    expect(
      validate([{ name: "email", label: "Business email", type: "email", required: true }], {
        email: "invalid-email-string",
      }).email
    ).toBe("Enter a valid email address, like name@example.com.");

    const tooLong = validate(
      [
        { name: "company", label: "Company name", maxLength: 5 },
        { name: "phone", label: "Phone number", type: "tel" },
      ],
      { company: "Too Long Corp", phone: "123" }
    );
    expect(tooLong.company).toContain("Keep within 5 characters");
    expect(tooLong.phone).toContain("valid phone number");
  });

  it("validates integer year ranges, meeting slot ordering, and rejects duplicate slots", () => {
    const slotFields: Field[] = [
      { name: "year", label: "Year", type: "number", min: 1800, max: 2026 },
      { name: "slot1", label: "Slot 1", type: "slot", required: true },
      { name: "slot2", label: "Slot 2", type: "slot" },
    ];
    const bad = validate(slotFields, {
      year: "1750",
      slot1: { date: "2026-12-01", startTime: "15:00", endTime: "14:00" },
    });
    expect(bad.year).toContain("1800");
    expect(bad.slot1).toBe("End time must be after start time.");

    const dup = validate(slotFields, {
      year: "2020",
      slot1: { date: "2026-12-01", startTime: "14:00", endTime: "15:00" },
      slot2: { date: "2026-12-01", startTime: "14:00", endTime: "15:00" },
    });
    expect(dup.slot2).toContain("distinct time window");
  });

  it("validates partial optional client references (#3..5)", () => {
    const refFields: Field[] = [
      { name: "client_references", label: "Refs", type: "references", max: 5, required: true },
    ];
    const err = validate(refFields, {
      client_references: [
        { name: "A", organization: "Org A", contact: "a@org.com" },
        { name: "B", organization: "Org B", contact: "b@org.com" },
        { name: "C", organization: "", contact: "" },
      ],
    });
    expect(err.client_references).toContain("Client Reference 3");
  });

  it("accepts single and multi-file uploads up to 5 MB and enforces 0-byte and 20-file bounds", () => {
    const fileField: Field[] = [
      { name: "doc", label: "Document", type: "file", multiple: true, maxFiles: 25 },
    ];
    const validDocx = new File(["docx"], "profile.docx", {
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });
    const emptyPdf = new File([], "empty.pdf", { type: "application/pdf" });
    const invalidExe = new File(["exe"], "payload.exe", {
      type: "application/x-msdownload",
    });
    const oversized = new File(["x"], "large.pdf", { type: "application/pdf" });
    Object.defineProperty(oversized, "size", { value: MAX_FILE + 1 });

    expect(validate(fileField, { doc: validDocx })).toEqual({});
    expect(validate(fileField, { doc: [emptyPdf] }).doc).toContain("empty");
    expect(validate(fileField, { doc: invalidExe }).doc).toContain(
      "PDF, PNG, JPG, DOCX, or XLSX"
    );
    expect(validate(fileField, { doc: oversized }).doc).toContain(
      "larger than 5 MB"
    );

    const manyFiles = Array.from({ length: MAX_FILES_PER_SUBMISSION + 1 }, (_, idx) => {
      return new File(["ok"], `file-${idx}.pdf`, { type: "application/pdf" });
    });
    expect(validate(fileField, { doc: manyFiles }).doc).toContain(
      `Up to ${MAX_FILES_PER_SUBMISSION} files total`
    );
  });
});

describe("buildSubmissionPayload() & PrivacyVerify helpers", () => {
  it("builds exact ContactEnquiryIn schema", () => {
    const payload = buildSubmissionPayload("contact", {
      contact: "Alice Rivera",
      email: "alice@acme.io",
      phone: "+1 555 222 3333",
      country: "US",
      company: "Acme Corp",
      enquiryType: "services",
      message: "Looking for ERP implementation partner.",
      consent: true,
    });
    expect(payload).toEqual({
      full_name: "Alice Rivera",
      designation: null,
      business_email: "alice@acme.io",
      phone: "+15552223333",
      country: "US",
      company_name: "Acme Corp",
      lead_source: "public_website",
      privacy_consent: true,
      enquiry_type: "services",
      message: "Looking for ERP implementation partner.",
    });
  });

  it("normalizes phone numbers to standard E.164 format and country to 2-letter ISO", () => {
    expect(normalizeCountryCode("United States")).toBe("US");
    expect(normalizeCountryCode("india")).toBe("IN");
    expect(normalizeCountryCode("GB")).toBe("GB");
    expect(normalizeCountryCode("unknown")).toBe("US");

    expect(normalizePhoneToE164("+1 (555) 234-5678", "US")).toBe("+15552345678");
    expect(normalizePhoneToE164("+91 98765-43210", "IN")).toBe("+919876543210");
    expect(normalizePhoneToE164("5552345678", "US")).toBe("+15552345678");
    expect(normalizePhoneToE164("09876543210", "IN")).toBe("+919876543210");
    expect(normalizePhoneToE164("00442079460958", "GB")).toBe("+442079460958");
  });

  it("builds exact PartnerApplicationIn schema with up to 5 references and document_ids", () => {
    const payload = buildSubmissionPayload(
      "partner-application",
      {
        legalName: "Deccan Systems Pvt Ltd",
        year: "2018",
        website: "https://deccansys.example",
        address: "Hyderabad, India",
        country: "IN",
        contact: "Rohan Rao",
        designation: "Director",
        email: "rohan@deccansys.example",
        phone: "+91 98765 43210",
        contact_country: "IN",
        workforce: "50_to_100",
        turnover: "inr_2_to_10_crore",
        model: "direct_project_engagement",
        service_categories: ["erp", "web_applications"],
        infra: "Dual ISP + RBAC",
        clients: "US enterprise web portals",
        client_references: [
          { name: "Jane", organization: "Client A", contact: "jane@clienta.com" },
          { name: "John", organization: "Client B", contact: "john@clientb.com" },
          { name: "Priya", organization: "Client C", contact: "priya@clientc.com" },
        ],
        consent: true,
      },
      ["doc-uuid-1", "doc-uuid-2"]
    );
    expect(payload.year_established).toBe(2018);
    expect(payload.company_country).toBe("IN");
    expect(payload.phone).toBe("+919876543210");
    expect(payload.service_categories).toEqual(["erp", "web_applications"]);
    expect(payload.document_ids).toEqual(["doc-uuid-1", "doc-uuid-2"]);
    expect(payload.client_references).toHaveLength(3);
  });

  it("builds MeetingRequestIn with up to 3 preferred slots and UTC ISO strings", () => {
    const payload = buildSubmissionPayload("meeting-request", {
      contact: "Samira Patel",
      email: "samira@meridiansys.example",
      phone: "+1 555 222 3333",
      country: "US",
      timezone: "America/New_York",
      purpose: "Discuss delivery alignment.",
      slot1: { date: "2026-12-01", startTime: "14:00", endTime: "14:30" },
      slot2: { date: "2026-12-02", startTime: "15:00", endTime: "15:30" },
      slot3: { date: "2026-12-03", startTime: "16:00", endTime: "16:30" },
      consent: true,
    });
    expect(payload.preferred_slots).toEqual([
      { start: "2026-12-01T14:00:00Z", end: "2026-12-01T14:30:00Z" },
      { start: "2026-12-02T15:00:00Z", end: "2026-12-02T15:30:00Z" },
      { start: "2026-12-03T16:00:00Z", end: "2026-12-03T16:30:00Z" },
    ]);
  });

  it("permits consumer emails when allowFreeEmail is true and builds PrivacyRequestIn & PrivacyVerifyIn", () => {
    const privacyFields: Field[] = [
      {
        name: "email",
        label: "Contact email",
        type: "email",
        required: true,
        allowFreeEmail: true,
      },
      { name: "kind", label: "Request type", type: "select", required: true },
      { name: "details", label: "Additional details", type: "textarea" },
    ];
    expect(
      validate(privacyFields, { email: "person@gmail.com", kind: "access" })
    ).toEqual({});

    expect(
      buildSubmissionPayload("privacy-request", {
        email: "person@gmail.com",
        kind: "deletion",
        details: "Remove contact record CS-CON-2026-0001.",
      })
    ).toEqual({
      email: "person@gmail.com",
      kind: "deletion",
      details: "Remove contact record CS-CON-2026-0001.",
    });

    expect(validatePrivacyVerifyToken("short")).toContain("at least 10");
    expect(validatePrivacyVerifyToken("verif_tok_1234567890")).toBeNull();
    expect(buildPrivacyVerifyPayload("  verif_tok_1234567890  ")).toEqual({
      token: "verif_tok_1234567890",
    });
  });

  it("maps FastAPI HTTPValidationError & ErrorResponse field details back to UI keys", () => {
    const parsed422 = parseBackendFormError(
      "project-enquiry",
      {
        detail: [
          {
            loc: ["body", "expected_timeline"],
            msg: "String should have at most 200 characters",
            type: "string_too_long",
          },
          {
            loc: ["body", "file"],
            msg: "Unsupported document format",
            type: "value_error",
          },
        ],
      },
      422,
      "brief"
    );
    expect(parsed422.fieldErrors).toEqual({
      expected_timeline: "String should have at most 200 characters",
      brief: "Unsupported document format",
    });

    const parsedSlot = parseBackendFormError(
      "meeting-request",
      {
        success: false,
        message: "Validation failed",
        error: {
          code: "VALIDATION_ERROR",
          details: [{ loc: ["body", "preferred_slots", 1, "start"], msg: "Slot must be in the future" }],
        },
      },
      422
    );
    expect(parsedSlot.summaryMessage).toBe("Validation failed (VALIDATION_ERROR)");
    expect(parsedSlot.fieldErrors.slot2).toBe("Slot must be in the future");

    expect(parseBackendFormError("contact", null, 429).summaryMessage).toContain(
      "Too many requests"
    );

    expect(
      parseBackendFormError("project-enquiry", { code: "BOT_CHECK_FAILED" }, 403).summaryMessage
    ).toBe("Please complete the verification and try again.");
    expect(parseBackendFormError("partner-application", null, 403).summaryMessage).toBe(
      "Please complete the verification and try again."
    );
    // Non-bot 403 with server message must not be masked into verification error
    expect(
      parseBackendFormError("contact", { message: "Origin not permitted", error: { code: "CORS_FORBIDDEN" } }, 403).summaryMessage
    ).toBe("Origin not permitted (CORS_FORBIDDEN)");
    // Bot check with custom server detail includes the verification instruction
    expect(
      parseBackendFormError("contact", { message: "Token expired on Cloudflare", error: { code: "BOT_CHECK_FAILED" } }, 403).summaryMessage
    ).toBe("Token expired on Cloudflare Please complete the verification and try again.");
  });

  it("formats file size labels cleanly", () => {
    expect(formatFileSize(512)).toBe("512 B");
    expect(formatFileSize(2048)).toBe("2 KB");
    expect(formatFileSize(2 * 1024 * 1024)).toBe("2.0 MB");
  });

  it("formats UTC meeting windows cleanly across international time zones and adds durations", () => {
    expect(addMinutesToUtcTime("14:00", 30)).toBe("14:30");
    expect(addMinutesToUtcTime("14:30", 45)).toBe("15:15");
    expect(addMinutesToUtcTime("23:45", 30)).toBeNull();

    const slot = { date: "2026-12-01", startTime: "14:00", endTime: "14:30" };
    const ny = formatSlotInTimezone(slot, "America/New_York");
    const ist = formatSlotInTimezone(slot, "Asia/Kolkata");
    expect(ny).toContain("09:00 AM");
    expect(ist).toContain("07:30 PM");
  });

  describe("calculateFormProgress() & isFieldValidAndCompleted()", () => {
    const testFields: Field[] = [
      { name: "company", label: "Company", required: true },
      { name: "contact", label: "Contact", required: true },
      { name: "designation", label: "Designation" }, // optional
      { name: "email", label: "Email", type: "email", required: true },
      { name: "consent", label: "Consent", type: "checkbox", required: true },
    ];

    it("displays 0% on a completely empty form", () => {
      const res = calculateFormProgress(testFields, {});
      expect(res.percentage).toBe(0);
      expect(res.completedRequired).toBe(0);
      expect(res.totalRequired).toBe(4); // 4 required, 1 optional
    });

    it("does not count invalid or whitespace-only inputs as completed", () => {
      const res = calculateFormProgress(testFields, {
        company: "   ",
        email: "not-an-email",
        consent: false,
      });
      expect(res.percentage).toBe(0);
      expect(res.completedRequired).toBe(0);
    });

    it("increases percentage as valid required fields are entered", () => {
      // 1 of 4 = 25%
      const res1 = calculateFormProgress(testFields, { company: "Acme Corp" });
      expect(res1.percentage).toBe(25);
      expect(res1.completedRequired).toBe(1);

      // 2 of 4 = 50%
      const res2 = calculateFormProgress(testFields, {
        company: "Acme Corp",
        contact: "Alice",
      });
      expect(res2.percentage).toBe(50);
      expect(res2.completedRequired).toBe(2);

      // 3 of 4 = 75%
      const res3 = calculateFormProgress(testFields, {
        company: "Acme Corp",
        contact: "Alice",
        email: "alice@acme.com",
      });
      expect(res3.percentage).toBe(75);
      expect(res3.completedRequired).toBe(3);
    });

    it("does not artificially increase progress when optional fields are populated", () => {
      const withoutOpt = calculateFormProgress(testFields, { company: "Acme Corp" });
      const withOpt = calculateFormProgress(testFields, {
        company: "Acme Corp",
        designation: "VP Engineering",
      });
      expect(withoutOpt.percentage).toBe(25);
      expect(withOpt.percentage).toBe(25);
    });

    it("decreases percentage when a previously completed field is cleared", () => {
      const filled = calculateFormProgress(testFields, {
        company: "Acme Corp",
        contact: "Alice",
      });
      expect(filled.percentage).toBe(50);

      const cleared = calculateFormProgress(testFields, {
        company: "Acme Corp",
        contact: "",
      });
      expect(cleared.percentage).toBe(25);
    });

    it("reaches exactly 100% when all required fields are validly completed", () => {
      const complete = calculateFormProgress(testFields, {
        company: "Acme Corp",
        contact: "Alice",
        email: "alice@acme.com",
        consent: true,
      });
      expect(complete.percentage).toBe(100);
      expect(complete.completedRequired).toBe(4);
    });

    it("validates multi-select and file upload completion requirements", () => {
      const advancedFields: Field[] = [
        {
          name: "categories",
          label: "Categories",
          type: "checkbox-group",
          required: true,
        },
        {
          name: "proof",
          label: "Proof",
          type: "file",
          required: true,
        },
      ];

      // Empty
      expect(calculateFormProgress(advancedFields, {}).percentage).toBe(0);

      // Empty array or empty file
      expect(
        calculateFormProgress(advancedFields, { categories: [] }).percentage
      ).toBe(0);

      // Valid multi-select
      expect(
        calculateFormProgress(advancedFields, { categories: ["erp"] }).percentage
      ).toBe(50);

      // Valid file
      const validFile = new File(["ok"], "doc.pdf", { type: "application/pdf" });
      expect(
        calculateFormProgress(advancedFields, {
          categories: ["erp"],
          proof: validFile,
        }).percentage
      ).toBe(100);
    });

    it("validates newsletter subscription and unsubscribe inputs", () => {
      expect(validateNewsletterSubscription("", false)).toEqual({
        email: "Please enter your email address.",
        consent: "You need to agree to receive updates.",
      });
      expect(validateNewsletterSubscription("invalid-email", true)).toEqual({
        email: "Please enter a valid email address.",
      });
      expect(validateNewsletterSubscription("valid@example.com", true)).toEqual({});

      expect(validateNewsletterUnsubscribe("", "")).toEqual({
        email: "Please enter your email address.",
        token: "Unsubscribe token is required.",
      });
      expect(validateNewsletterUnsubscribe("valid@example.com", "tok-123")).toEqual({});
    });
  });
});
