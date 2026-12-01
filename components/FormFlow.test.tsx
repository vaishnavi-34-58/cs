import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FormFlow from "./FormFlow";
import type { Step } from "@/lib/forms";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const singleSteps: Step[] = [
  {
    title: "Details",
    fields: [
      {
        name: "enquiryType",
        label: "Enquiry type",
        type: "select",
        options: [{ value: "general_information", label: "General information" }],
        required: true,
      },
      { name: "company", label: "Company name", maxLength: 200 },
      { name: "contact", label: "Contact person", required: true, maxLength: 150 },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone number", type: "tel", required: true },
      {
        name: "country",
        label: "Country",
        type: "select",
        options: [{ value: "US", label: "United States" }],
        required: true,
      },
      {
        name: "message",
        label: "Message",
        type: "textarea",
        minLength: 5,
        maxLength: 5000,
        required: true,
      },
      { name: "consent", label: "Consent to contact", type: "checkbox", required: true },
    ],
  },
];

const multiSteps: Step[] = [
  {
    title: "Company",
    fields: [{ name: "legalName", label: "Legal company name", required: true }],
  },
  {
    title: "Capabilities",
    fields: [
      {
        name: "service_categories",
        label: "Service categories",
        type: "checkbox-group",
        options: [{ value: "erp", label: "ERP Solutions" }],
        required: true,
      },
    ],
  },
  {
    title: "Operations",
    fields: [
      {
        name: "client_references",
        label: "Client references",
        type: "references",
        max: 5,
        required: true,
      },
    ],
  },
  {
    title: "Documents",
    fields: [
      {
        name: "reg",
        label: "Registration proof",
        type: "file",
        multiple: true,
        maxFiles: 3,
        evidenceCategory: "registration_proof",
      },
    ],
  },
  {
    title: "Declaration",
    fields: [{ name: "consent", label: "Confirm accuracy", type: "checkbox", required: true }],
  },
];

async function fillValidContact(user: ReturnType<typeof userEvent.setup>) {
  await user.selectOptions(screen.getByLabelText(/Enquiry type/i), "general_information");
  await user.type(screen.getByLabelText(/Company name/i), "Northwind Systems");
  await user.type(screen.getByLabelText(/Contact person/i), "Alice Rivera");
  await user.type(screen.getByLabelText(/Business email|Email/i), "alice@northwind.io");
  await user.type(screen.getByLabelText(/Phone number/i), "+1 555 234 5678");
  await user.selectOptions(screen.getByLabelText(/Country/i), "US");
  await user.type(screen.getByLabelText(/Message/i), "Interested in ERP services.");
  await user.click(screen.getByLabelText(/Consent to contact/i));
}

describe("FormFlow", () => {
  it("validates required fields and accepts both personal and business email addresses", async () => {
    const user = userEvent.setup();
    render(
      <FormFlow
        formType="contact"
        submitPath="/api/v1/enquiries/contact"
        steps={singleSteps}
      />
    );

    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Fix the highlighted fields");
    expect(screen.getByText("Enter contact person.")).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Business email|Email/i), "invalid-email");
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(screen.getByText("Enter a valid email address, like name@example.com.")).toBeInTheDocument();

    await user.clear(screen.getByLabelText(/Business email|Email/i));
    await user.type(screen.getByLabelText(/Business email|Email/i), "alice@gmail.com");
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(screen.queryByText("Use a business email address.")).not.toBeInTheDocument();
  });

  it("shows honest blocked state and preserves answers when bot verification is unconfigured", async () => {
    const user = userEvent.setup();
    render(
      <FormFlow
        formType="contact"
        submitPath="/api/v1/enquiries/contact"
        steps={singleSteps}
      />
    );

    await fillValidContact(user);
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Live submission blocked pending anti-bot verification setup."
    );
    expect(screen.getByLabelText(/Company name/i)).toHaveValue("Northwind Systems");
    expect(screen.queryByText(/submission was received/i)).not.toBeInTheDocument();
  });

  it("maps backend 422 field-level validation errors onto inputs and preserves user answers", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          message: "Validation failed",
          error: {
            code: "VALIDATION_ERROR",
            details: [
              { loc: ["body", "business_email"], msg: "Disposable domain rejected" },
            ],
          },
        }),
        { status: 422, headers: { "content-type": "application/json" } }
      )
    );

    render(
      <FormFlow
        formType="contact"
        submitPath="/api/v1/enquiries/contact"
        steps={singleSteps}
        endpointOverride="https://api.example.test/api/v1/enquiries/contact"
      />
    );

    await fillValidContact(user);
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    await waitFor(() => {
      expect(screen.getByText("Disposable domain rejected")).toBeInTheDocument();
      expect(screen.getByText("Validation failed (VALIDATION_ERROR)")).toBeInTheDocument();
    });
    expect(screen.getByLabelText(/Company name/i)).toHaveValue("Northwind Systems");
  });

  it("preserves user input and shows timeout error cleanly on slow network + prevents duplicate clicks", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation((_url, init) => {
      return new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => {
          const err = new Error("Aborted");
          err.name = "AbortError";
          reject(err);
        });
      });
    });

    render(
      <FormFlow
        formType="contact"
        submitPath="/api/v1/enquiries/contact"
        steps={singleSteps}
        endpointOverride="https://api.example.test/api/v1/enquiries/contact"
        requestTimeoutMs={150}
      />
    );

    await fillValidContact(user);
    const btn = screen.getByRole("button", { name: "Send enquiry" });
    await user.dblClick(btn);

    expect(fetchSpy).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Request timed out");
    });
    expect(screen.getByLabelText(/Company name/i)).toHaveValue("Northwind Systems");
  });

  it("renders SubmissionOut reference_number on 201 backend confirmation without displaying lookup_token", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          message: "Created",
          data: {
            reference_number: "CS-CON-2026-0042",
            lookup_token: "tok-lookup-99",
            enquiry_type: "contact",
            status: "submitted",
            submitted_at: "2026-11-10T17:00:00Z",
            documents_attached: 0,
          },
          meta: null,
        }),
        { status: 201, headers: { "content-type": "application/json" } }
      )
    );

    render(
      <FormFlow
        formType="contact"
        submitPath="/api/v1/enquiries/contact"
        steps={singleSteps}
        endpointOverride="https://api.example.test/api/v1/enquiries/contact"
        botTokenOverride="test-bot-token"
      />
    );

    await fillValidContact(user);
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("CS-CON-2026-0042");
    });
    expect(screen.getByRole("status")).not.toHaveTextContent("tok-lookup-99");

    const [, reqInit] = fetchSpy.mock.calls[0];
    const headers = reqInit?.headers as Record<string, string>;
    expect(headers["X-Bot-Token"]).toBe("test-bot-token");
    expect(headers["Idempotency-Key"]).toBeTruthy();
    expect(JSON.parse(String(reqInit?.body))).toMatchObject({
      full_name: "Alice Rivera",
      country: "US",
      enquiry_type: "general_information",
      privacy_consent: true,
    });
  });

  it("uploads multiple documents first, caches uploaded ID on partial retry, and submits Partnership payload", async () => {
    const user = userEvent.setup();
    const file1 = new File(["pdf1"], "registration.pdf", { type: "application/pdf" });
    const file2 = new File(["pdf2"], "certificate.pdf", { type: "application/pdf" });

    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            success: true,
            message: "Uploaded",
            data: {
              document_id: "doc-uuid-1111",
              original_filename: "registration.pdf",
              content_type: "application/pdf",
              file_size: 4,
              checksum_sha256: "abc",
              upload_status: "quarantined",
            },
            meta: null,
          }),
          { status: 201, headers: { "content-type": "application/json" } }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            success: false,
            message: "File quota temporarily exceeded",
            error: { code: "STORAGE_UNAVAILABLE", details: [] },
          }),
          { status: 503, headers: { "content-type": "application/json" } }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            success: true,
            message: "Uploaded",
            data: {
              document_id: "doc-uuid-2222",
              original_filename: "certificate.pdf",
              content_type: "application/pdf",
              file_size: 4,
              checksum_sha256: "def",
              upload_status: "quarantined",
            },
            meta: null,
          }),
          { status: 201, headers: { "content-type": "application/json" } }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            success: true,
            message: "Submitted",
            data: {
              reference_number: "CS-PTR-2026-0007",
              lookup_token: "ptr-tok-77",
              enquiry_type: "partner",
              status: "received",
              submitted_at: "2026-11-11T04:00:00Z",
              documents_attached: 2,
            },
            meta: null,
          }),
          { status: 201, headers: { "content-type": "application/json" } }
        )
      );

    render(
      <FormFlow
        formType="partner-application"
        submitPath="/api/v1/enquiries/partner"
        uploadPurpose="partner_evidence"
        steps={multiSteps}
        endpointOverride="https://api.example.test/api/v1/enquiries/partner"
        botTokenOverride="bot-tok"
      />
    );

    await user.type(screen.getByLabelText(/Legal company name/i), "Apex Delivery Pvt Ltd");
    await user.click(screen.getByRole("button", { name: "Next step" }));

    await user.click(screen.getByLabelText(/ERP Solutions/i));
    await user.click(screen.getByRole("button", { name: "Next step" }));

    await user.type(screen.getByLabelText(/Contact Name/i, { selector: "#f-client_references-0-name" }), "Ref One");
    await user.type(screen.getByLabelText(/Organization/i, { selector: "#f-client_references-0-org" }), "Org A");
    await user.type(screen.getByLabelText(/Email or Phone/i, { selector: "#f-client_references-0-contact" }), "a@org.com");
    await user.type(screen.getByLabelText(/Contact Name/i, { selector: "#f-client_references-1-name" }), "Ref Two");
    await user.type(screen.getByLabelText(/Organization/i, { selector: "#f-client_references-1-org" }), "Org B");
    await user.type(screen.getByLabelText(/Email or Phone/i, { selector: "#f-client_references-1-contact" }), "b@org.com");
    await user.click(screen.getByRole("button", { name: /Add optional client reference/i }));
    await user.type(screen.getByLabelText(/Contact Name/i, { selector: "#f-client_references-2-name" }), "Ref Three");
    await user.type(screen.getByLabelText(/Organization/i, { selector: "#f-client_references-2-org" }), "Org C");
    await user.type(screen.getByLabelText(/Email or Phone/i, { selector: "#f-client_references-2-contact" }), "c@org.com");
    await user.click(screen.getByRole("button", { name: "Next step" }));

    const fileInput = document.querySelector("#f-reg") as HTMLInputElement;
    await user.upload(fileInput, [file1, file2]);
    expect(screen.getByText("registration.pdf")).toBeInTheDocument();
    expect(screen.getByText("certificate.pdf")).toBeInTheDocument();
    expect(screen.getAllByText(/Selected locally/i)).toHaveLength(2);
    await user.click(screen.getByRole("button", { name: "Next step" }));

    await user.click(screen.getByLabelText(/Confirm accuracy/i));
    await user.click(screen.getByRole("button", { name: "Review application" }));

    expect(screen.getByText("Apex Delivery Pvt Ltd")).toBeInTheDocument();
    expect(screen.getByText(/Ref Three \(Org C\)/)).toBeInTheDocument();

    // First submit: file1 succeeds, file2 fails 503
    await user.click(screen.getByRole("button", { name: "Submit application" }));
    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "File quota temporarily exceeded"
      );
    });

    // Retry directly from Review step -> reuses doc-uuid-1111 and uploads only file2
    await user.click(screen.getByRole("button", { name: "Submit application" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("CS-PTR-2026-0007");
    });

    // Should have called upload for file1, failed file2, retried ONLY file2, then submitted form (4 calls total)
    expect(fetchSpy).toHaveBeenCalledTimes(4);
    const finalBody = JSON.parse(String(fetchSpy.mock.calls[3]?.[1]?.body));
    expect(finalBody.document_ids).toEqual(["doc-uuid-1111", "doc-uuid-2222"]);
    expect(finalBody.client_references).toHaveLength(3);
  });

  it("renders dedicated privacy-request receipt without fake reference lookup instructions", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          message: "Verification email dispatched.",
          data: { status: "pending_verification", kind: "access" },
          meta: null,
        }),
        { status: 201, headers: { "content-type": "application/json" } }
      )
    );

    const privacySteps: Step[] = [
      {
        title: "Privacy",
        fields: [
          {
            name: "email",
            label: "Contact email",
            type: "email",
            allowFreeEmail: true,
            required: true,
          },
          {
            name: "kind",
            label: "Request type",
            type: "select",
            options: [{ value: "access", label: "Access submitted records" }],
            required: true,
          },
        ],
      },
    ];

    render(
      <FormFlow
        formType="privacy-request"
        submitPath="/api/v1/privacy/requests"
        steps={privacySteps}
        submitLabel="Submit privacy request"
        endpointOverride="https://api.example.test/api/v1/privacy/requests"
        botTokenOverride="bot-tok"
      />
    );

    await user.type(screen.getByLabelText(/Contact email/i), "user@gmail.com");
    await user.selectOptions(screen.getByLabelText(/Request type/i), "access");
    await user.click(screen.getByRole("button", { name: "Submit privacy request" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Privacy request registered");
      expect(screen.getByRole("status")).toHaveTextContent("pending_verification");
    });
    expect(screen.queryByText(/Enquiry Status Lookup/i)).not.toBeInTheDocument();
  });

  it("supports meeting slot duration presets, timezone preview, collapsible optional slots, and compact file inputs", async () => {
    const user = userEvent.setup();
    const meetingSteps: Step[] = [
      {
        title: "Meetings",
        fields: [
          {
            name: "timezone",
            label: "Preferred time zone",
            type: "select",
            options: [{ value: "America/New_York", label: "US Eastern" }],
            required: true,
          },
          { name: "slot1", label: "Preferred slot 1", type: "slot", required: true },
          {
            name: "slot3",
            label: "Alternative slot 3",
            type: "slot",
            collapsibleLabel: "Add a 3rd alternative window (optional)",
          },
          {
            name: "supporting_doc",
            label: "Supporting document",
            type: "file",
            layout: "compact",
          },
        ],
      },
    ];

    render(
      <FormFlow
        formType="meeting-request"
        submitPath="/api/v1/meetings"
        steps={meetingSteps}
        submitLabel="Submit meeting request"
      />
    );

    expect(document.querySelector("#f-slot3-date")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Add a 3rd alternative window/i }));
    expect(document.querySelector("#f-slot3-date")).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/Preferred time zone/i), "America/New_York");
    await user.type(document.querySelector("#f-slot1-date") as HTMLElement, "2026-12-01");
    await user.type(document.querySelector("#f-slot1-start") as HTMLElement, "14:00");
    await user.click(screen.getAllByRole("button", { name: "+30m" })[0]);

    expect(document.querySelector("#f-slot1-end")).toHaveValue("14:30");
    expect(screen.getByText(/Local Conversion Check \(America\/New_York\)/)).toBeInTheDocument();
    expect(screen.getByText(/09:00 AM/)).toBeInTheDocument();

    const compactFile = new File(["ok"], "agenda.pdf", { type: "application/pdf" });
    await user.upload(document.querySelector("#f-supporting_doc") as HTMLInputElement, compactFile);
    expect(screen.getByText(/agenda\.pdf/)).toBeInTheDocument();
  });

  it("calculates progress percentage from valid completed data (0% initially, increasing as valid data is entered)", async () => {
    const user = userEvent.setup();
    const testMultiSteps: Step[] = [
      {
        title: "Company",
        fields: [{ name: "legalName", label: "Legal company name", required: true }],
      },
      {
        title: "Contact",
        fields: [{ name: "contact", label: "Contact person", required: true }],
      },
    ];

    render(
      <FormFlow
        formType="partner-application"
        submitPath="/api/v1/enquiries/partner"
        steps={testMultiSteps}
      />
    );

    // Initial empty state = 0% complete, NOT 33% or 50%
    expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
    expect(screen.getByText("0% complete")).toBeInTheDocument();

    // Whitespace does not increase progress
    await user.type(screen.getByLabelText(/Legal company name/i), "   ");
    expect(screen.getByText("0% complete")).toBeInTheDocument();

    // Valid data increases progress to 50% (1 of 2 required fields)
    await user.clear(screen.getByLabelText(/Legal company name/i));
    await user.type(screen.getByLabelText(/Legal company name/i), "Global Tech Corp");
    expect(screen.getByText("50% complete")).toBeInTheDocument();

    // Advance to step 2 without filling contact: progress remains 50%
    await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();
    expect(screen.getByText("50% complete")).toBeInTheDocument();

    // Fill contact: reaches 100% complete
    await user.type(screen.getByLabelText(/Contact person/i), "Sarah Connor");
    expect(screen.getByText("100% complete")).toBeInTheDocument();
  });

  it("renders dedicated route links on centered Contact layout and defaults to General Enquiry", () => {
    render(
      <FormFlow
        formType="contact"
        submitPath="/api/v1/enquiries/contact"
        steps={singleSteps}
        layoutVariant="centered-card"
        initialValues={{ enquiryType: "general_information" }}
        categories={[
          {
            id: "general",
            label: "General Enquiry",
            subtitle: "Use this contact form",
            value: "general_information",
          },
          {
            id: "project",
            label: "Project",
            subtitle: "Scope a requirement",
            href: "/project-opportunities",
          },
          {
            id: "partnership",
            label: "Partnership",
            subtitle: "Apply to join",
            href: "/partnerships/apply",
          },
          {
            id: "strategic",
            label: "Strategic Discussion",
            subtitle: "Confidential talks",
            href: "/strategic-discussions",
          },
          {
            id: "meeting",
            label: "Meeting",
            subtitle: "Request a call",
            href: "/meetings",
          },
        ]}
      />
    );

    const generalBtn = screen.getByRole("button", { name: /General Enquiry/i });
    expect(generalBtn).toHaveAttribute("aria-pressed", "true");

    expect(screen.getByRole("link", { name: /Project/i })).toHaveAttribute(
      "href",
      "/project-opportunities"
    );
    expect(screen.getByRole("link", { name: /Partnership/i })).toHaveAttribute(
      "href",
      "/partnerships/apply"
    );
    expect(
      screen.getByRole("link", { name: /Strategic Discussion/i })
    ).toHaveAttribute("href", "/strategic-discussions");
    expect(screen.getByRole("link", { name: /Meeting/i })).toHaveAttribute(
      "href",
      "/meetings"
    );

    expect(screen.getByLabelText(/Enquiry type/i)).toHaveValue(
      "general_information"
    );
  });
});
