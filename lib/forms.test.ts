import { describe, expect, it } from "vitest";
import {
  type Field,
  buildContactHref,
  buildPrivacyVerifyPayload,
  buildSubmissionPayload,
  calculateFormProgress,
  normalizeCountryCode,
  normalizePhoneToE164,
  parseBackendFormError,
  resolveContactInitialValues,
  resolvePartnerInitialValues,
  validate,
  validateNewsletterSubscription,
  validateNewsletterUnsubscribe,
  validatePrivacyVerifyToken,
} from "./forms";
import {
  COUNTRY_DIAL_SPECS,
  filterCountryDialSpecs,
  formatPhoneInputForCountry,
  formatPhoneToE164,
  getCountryDialSpec,
  validatePhoneForCountry,
} from "./phone";

describe("validate()", () => {
  const fields: Field[] = [
    { name: "company", label: "Company name", required: true, maxLength: 200 },
    { name: "email", label: "Business email", type: "email", required: true },
    { name: "phone", label: "Phone number", type: "tel", required: true },
    { name: "country", label: "Country", type: "select", required: true },
    { name: "year", label: "Year established", type: "number", min: 1800, max: 2026 },
    { name: "consent", label: "Consent", type: "checkbox", required: true },
  ];

  it("requires mandatory fields and consent", () => {
    const errors = validate(fields, {});
    expect(errors.company).toBe("Enter company name.");
    expect(errors.email).toBe("Enter business email.");
    expect(errors.phone).toBe("Enter phone number.");
    expect(errors.country).toBe("Enter country.");
    expect(errors.consent).toBe("You need to agree to continue.");
  });

  it("enforces maxLength, accepts valid email domains, and checks country-aware phone rules", () => {
    for (const domain of [
      "gmail.com",
      "yahoo.com",
      "hotmail.com",
      "outlook.com",
      "company.com",
    ]) {
      expect(
        validate(
          [{ name: "email", label: "Business email", type: "email", required: true }],
          { email: `user@${domain}` }
        ).email
      ).toBeUndefined();
    }
    expect(
      validate(
        [{ name: "email", label: "Business email", type: "email", required: true }],
        { email: "invalid-email-string" }
      ).email
    ).toBe("Enter a valid email address, like name@example.com.");

    const tooShort = validate(
      [
        { name: "company", label: "Company name", maxLength: 5 },
        { name: "phone", label: "Phone number", type: "tel" },
      ],
      { company: "Too Long Corp", phone: "123", phone_country: "US" }
    );
    expect(tooShort.company).toContain("Keep within 5 characters");
    expect(tooShort.phone).toContain("valid 10-digit phone number for United States (+1)");
  });

  it("dynamically adjusts phone validation based on selected country_code (US, IN, SG, GB, AU)", () => {
    const telFields: Field[] = [
      { name: "phone", label: "Phone number", type: "tel", required: true },
    ];

    // Singapore requires 8 digits
    expect(validate(telFields, { phone: "6123 4567", phone_country: "SG" }).phone).toBeUndefined();
    expect(validate(telFields, { phone: "6123456", phone_country: "SG" }).phone).toContain(
      "8-digit phone number for Singapore (+65)"
    );

    // India requires 10 digits (not restricted or forced for other countries)
    expect(validate(telFields, { phone: "98765 43210", phone_country: "IN" }).phone).toBeUndefined();
    expect(validate(telFields, { phone: "98765432", phone_country: "IN" }).phone).toContain(
      "10-digit phone number for India (+91)"
    );

    // United Kingdom accepts 10-11 digits
    expect(validate(telFields, { phone: "7911 123456", phone_country: "GB" }).phone).toBeUndefined();
    expect(validate(telFields, { phone: "20 7946 0958", phone_country: "GB" }).phone).toBeUndefined();
    expect(validate(telFields, { phone: "12345", phone_country: "GB" }).phone).toContain(
      "10–11 digit phone number for United Kingdom (+44)"
    );

    // Australia requires 9 digits (with leading 0 stripped cleanly)
    expect(validate(telFields, { phone: "0412 345 678", phone_country: "AU" }).phone).toBeUndefined();
  });
});

describe("phone.ts country dialing & E.164 helpers", () => {
  it("provides the curated major business markets prioritizing India and Western/APAC/MENA hubs", () => {
    expect(COUNTRY_DIAL_SPECS.map((c) => c.iso)).toEqual([
      "IN",
      "US",
      "GB",
      "CA",
      "AU",
      "AE",
      "SG",
      "DE",
      "FR",
    ]);
    expect(getCountryDialSpec("US").dialCode).toBe("+1");
    expect(getCountryDialSpec("IN").dialCode).toBe("+91");
    expect(getCountryDialSpec("DE").dialCode).toBe("+49");
    expect(getCountryDialSpec("AE").dialCode).toBe("+971");
    expect(COUNTRY_DIAL_SPECS.every((c) => Boolean(c.flag))).toBe(true);
  });

  it("filters countries cleanly by name, ISO code, or dialing code", () => {
    expect(filterCountryDialSpecs("India").some((c) => c.iso === "IN")).toBe(true);
    expect(filterCountryDialSpecs("+44").some((c) => c.iso === "GB")).toBe(true);
    expect(filterCountryDialSpecs("65").some((c) => c.iso === "SG")).toBe(true);
    expect(filterCountryDialSpecs("Germany").some((c) => c.iso === "DE")).toBe(true);
  });

  it("formats national display input per country and strips trunk 0s on E.164 normalization", () => {
    expect(formatPhoneInputForCountry("5552345678", "US")).toBe("(555) 234-5678");
    expect(formatPhoneInputForCountry("9876543210", "IN")).toBe("98765 43210");
    expect(formatPhoneInputForCountry("61234567", "SG")).toBe("6123 4567");
    expect(formatPhoneInputForCountry("7911123456", "GB")).toBe("7911 123456");
    expect(formatPhoneToE164("07911123456", "GB")).toBe("+447911123456");
  });

  it("validates international numbers cleanly and formats to strict E.164", () => {
    expect(validatePhoneForCountry("6123 4567", "SG")).toBeNull();
    expect(validatePhoneForCountry("123", "US")).toContain("United States");

    expect(formatPhoneToE164("(555) 234-5678", "US")).toBe("+15552345678");
    expect(formatPhoneToE164("98765 43210", "IN")).toBe("+919876543210");
    expect(formatPhoneToE164("6123 4567", "SG")).toBe("+6561234567");
    expect(formatPhoneToE164("00442079460958", "GB")).toBe("+442079460958");
  });
});

describe("buildSubmissionPayload() & PrivacyVerify helpers", () => {
  it("builds exact ContactEnquiryIn schema using selected phone_country and country", () => {
    const payload = buildSubmissionPayload("contact", {
      contact: "Alice Rivera",
      email: "alice@acme.io",
      phone: "6123 4567",
      phone_country: "SG",
      country: "SG",
      company: "Acme Corp",
      enquiryType: "services",
      message: "Looking for ERP implementation.",
      consent: true,
    });
    expect(payload).toEqual({
      full_name: "Alice Rivera",
      designation: null,
      business_email: "alice@acme.io",
      phone: "+6561234567",
      country: "SG",
      company_name: "Acme Corp",
      lead_source: "public_website",
      privacy_consent: true,
      enquiry_type: "services",
      message: "Looking for ERP implementation.",
    });

    const splitNamePayload = buildSubmissionPayload("contact", {
      firstName: "Aarav",
      lastName: "Mehta",
      email: "aarav@acme.in",
      phone: "9876543210",
      phone_country: "IN",
      company: "Acme India",
      enquiryType: "services",
      solutionInterest: "erp-solutions",
      message: "Interested in ERP rollout.",
      consent: true,
    });
    expect(splitNamePayload.full_name).toBe("Aarav Mehta");
    expect(splitNamePayload.country).toBe("IN");
    expect(splitNamePayload.message).toBe(
      "Solution area: erp-solutions\n\nInterested in ERP rollout."
    );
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
      "contact",
      {
        detail: [
          {
            loc: ["body", "business_email"],
            msg: "Disposable domain rejected",
            type: "value_error",
          },
          {
            loc: ["body", "phone"],
            msg: "Invalid international phone",
            type: "value_error",
          },
        ],
      },
      422
    );
    expect(parsed422.fieldErrors).toEqual({
      email: "Disposable domain rejected",
      phone: "Invalid international phone",
    });

    expect(parseBackendFormError("contact", null, 429).summaryMessage).toContain(
      "Too many requests"
    );

    expect(
      parseBackendFormError(
        "contact",
        { message: "Origin not permitted", error: { code: "CORS_FORBIDDEN" } },
        403
      ).summaryMessage
    ).toBe("Origin not permitted (CORS_FORBIDDEN)");
    expect(
      parseBackendFormError(
        "contact",
        { message: "Bot check failed", error: { code: "BOT_CHECK_FAILED" } },
        403
      ).summaryMessage
    ).toBe("Bot check failed (BOT_CHECK_FAILED)");
  });

  describe("calculateFormProgress() & newsletter validators", () => {
    const testFields: Field[] = [
      { name: "company", label: "Company", required: true },
      { name: "contact", label: "Contact", required: true },
      { name: "designation", label: "Designation" },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "consent", label: "Consent", type: "checkbox", required: true },
    ];

    it("displays 0% on a completely empty form", () => {
      const res = calculateFormProgress(testFields, {});
      expect(res.percentage).toBe(0);
      expect(res.completedRequired).toBe(0);
      expect(res.totalRequired).toBe(4);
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

    it("increases and decreases percentage accurately as required fields change", () => {
      expect(calculateFormProgress(testFields, { company: "Acme Corp" }).percentage).toBe(25);
      expect(
        calculateFormProgress(testFields, { company: "Acme Corp", designation: "VP" }).percentage
      ).toBe(25);
      expect(
        calculateFormProgress(testFields, {
          company: "Acme Corp",
          contact: "Alice",
          email: "alice@acme.com",
          consent: true,
        }).percentage
      ).toBe(100);
      expect(
        calculateFormProgress(testFields, { company: "Acme Corp", contact: "" }).percentage
      ).toBe(25);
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

  describe("resolveContactInitialValues() & buildContactHref()", () => {
    it("defaults direct Contact visits cleanly to general_information without preselecting a solution", () => {
      expect(resolveContactInitialValues(undefined)).toEqual({
        enquiryType: "general_information",
      });
      expect(resolveContactInitialValues({ enquiry: "unknown_value" })).toEqual({
        enquiryType: "general_information",
      });
    });

    it("keeps Contact form focused strictly on general enquiries and solutions, ignoring legacy partner/collaborate params", () => {
      expect(resolveContactInitialValues({ enquiry: "other" })).toEqual({
        enquiryType: "general_information",
      });
      expect(resolveContactInitialValues({ enquiry: "collaborate" })).toEqual({
        enquiryType: "general_information",
      });
    });

    it("resolves Partner Application pathway query parameter cleanly", () => {
      expect(
        resolvePartnerInitialValues({ pathway: "direct_project_engagement" })
      ).toEqual({ model: "direct_project_engagement" });
      expect(
        resolvePartnerInitialValues(new URLSearchParams("pathway=vendor_subcontracting"))
      ).toEqual({ model: "vendor_subcontracting" });
      expect(resolvePartnerInitialValues({ pathway: "unknown" })).toEqual({});
    });

    it("maps Discuss This Service, Solution Contact Us, and topic query params to 'services' and exact solution title", () => {
      expect(
        resolveContactInitialValues({
          enquiry: "services",
          solution: "ERP Solutions",
        })
      ).toEqual({
        enquiryType: "services",
        solutionInterest: "ERP Solutions",
      });

      expect(
        resolveContactInitialValues({
          topic: "web_app_development",
        })
      ).toEqual({
        enquiryType: "services",
        solutionInterest: "Web Applications and Business Portals",
      });

      expect(
        resolveContactInitialValues({
          service: "banking-kyc-operations",
        })
      ).toEqual({
        enquiryType: "services",
        solutionInterest: "Banking KYC Operations",
      });

      expect(
        resolveContactInitialValues(
          new URLSearchParams("enquiry=services&solution=General+%2F+Multiple+Solutions")
        )
      ).toEqual({
        enquiryType: "services",
        solutionInterest: "General / Multiple Solutions",
      });

      expect(
        resolveContactInitialValues({
          topic: "back_office",
        })
      ).toEqual({
        enquiryType: "services",
        solutionInterest: "Back-office Support",
      });

      expect(
        buildSubmissionPayload("contact", {
          firstName: "Alex",
          lastName: "Morgan",
          email: "alex@example.com",
          phone: "5552345678",
          enquiryType: "general_information",
          solutionInterest: "ERP Solutions",
          message: "General partnership question.",
          consent: true,
        }).message
      ).toBe("General partnership question.");

      expect(
        buildContactHref({ enquiry: "services", solution: "Custom Software Development" })
      ).toBe("/contact?enquiry=services&solution=Custom+Software+Development");
    });
  });
});
