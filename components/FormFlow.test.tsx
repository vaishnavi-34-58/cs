import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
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
        options: [
          { value: "general_information", label: "General information" },
          { value: "other", label: "Collaboration & project enquiry" },
        ],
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
        options: [
          { value: "US", label: "United States" },
          { value: "IN", label: "India" },
          { value: "SG", label: "Singapore" },
        ],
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

async function fillValidContact(user: ReturnType<typeof userEvent.setup>) {
  await user.selectOptions(screen.getByLabelText(/Enquiry type/i), "general_information");
  await user.type(screen.getByLabelText(/Company name/i), "Northwind Systems");
  await user.type(screen.getByLabelText(/Contact person/i), "Alice Rivera");
  await user.type(screen.getByLabelText(/Business email|Email/i), "alice@northwind.io");
  await user.selectOptions(screen.getByLabelText(/^Country/i), "US");
  await user.type(screen.getByLabelText(/Phone number/i), "5552345678");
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
    expect(
      screen.getByText("Enter a valid email address, like name@example.com.")
    ).toBeInTheDocument();

    await user.clear(screen.getByLabelText(/Business email|Email/i));
    await user.type(screen.getByLabelText(/Business email|Email/i), "alice@gmail.com");
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(screen.queryByText("Use a business email address.")).not.toBeInTheDocument();
  });

  it("allows searching and selecting any country dialing code, dynamically adjusts validation & formatting, and submits E.164 phone", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          message: "Created",
          data: {
            reference_number: "CS-CON-2026-0091",
            lookup_token: "tok-sg-91",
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
      />
    );

    await user.selectOptions(screen.getByLabelText(/Enquiry type/i), "other");
    await user.type(screen.getByLabelText(/Company name/i), "Meridian Systems");
    await user.type(screen.getByLabelText(/Contact person/i), "Mei Lin");
    await user.type(screen.getByLabelText(/Email/i), "mei@meridian.sg");
    await user.selectOptions(screen.getByLabelText(/^Country/i), "IN");
    await user.type(screen.getByLabelText(/Message/i), "Collaboration discussion.");
    await user.click(screen.getByLabelText(/Consent to contact/i));

    // Open searchable country code combobox and switch from synced IN (+91) to Singapore (+65)
    const codeTrigger = screen.getByRole("combobox", {
      name: /Select country dialing code/i,
    });
    expect(codeTrigger).toHaveTextContent("+91");
    await user.click(codeTrigger);

    const searchInput = screen.getByLabelText(/Search country or dialing code/i);
    await user.type(searchInput, "Singapore");
    const listbox = screen.getByRole("listbox", { name: /Country dialing codes/i });
    await user.click(within(listbox).getByRole("option", { name: /Singapore/i }));

    expect(codeTrigger).toHaveTextContent("+65");
    const phoneInput = screen.getByLabelText(/Phone number/i);
    expect(phoneInput).toHaveAttribute("placeholder", "6123 4567");

    // Enter invalid 5-digit SG phone -> should trigger dynamic SG 8-digit message
    await user.type(phoneInput, "61234");
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(
      screen.getByText(/Enter a valid 8-digit phone number for Singapore \(\+65\)/i)
    ).toBeInTheDocument();

    // Complete 8 digits -> formats to "6123 4567" and submits "+6561234567"
    await user.type(phoneInput, "567");
    expect(phoneInput).toHaveValue("6123 4567");
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("CS-CON-2026-0091");
    });

    const submittedBody = JSON.parse(String(fetchSpy.mock.calls[0]?.[1]?.body));
    const submittedHeaders = fetchSpy.mock.calls[0]?.[1]?.headers as Record<string, string>;
    expect(submittedHeaders["X-Bot-Token"]).toBeUndefined();
    expect(submittedBody.phone).toBe("+6561234567");
    expect(submittedBody.country).toBe("IN");
  });

  it("renders no Turnstile widget and preserves answers on backend 403/error responses", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          message: "Bot check failed",
          error: { code: "BOT_CHECK_FAILED", details: [] },
        }),
        { status: 403, headers: { "content-type": "application/json" } }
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

    expect(screen.queryByText(/Anti-Bot Verification/i)).not.toBeInTheDocument();
    expect(screen.queryByTestId("turnstile-container")).not.toBeInTheDocument();

    await fillValidContact(user);
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Bot check failed (BOT_CHECK_FAILED)");
    });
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
      />
    );

    await fillValidContact(user);
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("CS-CON-2026-0042");
    });
    expect(screen.getByRole("status")).not.toHaveTextContent("tok-lookup-99");

    const postBody = JSON.parse(String(fetchSpy.mock.calls[0]?.[1]?.body));
    expect(postBody.phone).toBe("+15552345678");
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

  it("renders centered-card Contact Us layout with split names, curated country codes with flags, solution dropdown, and Privacy Policy notice", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          message: "Created",
          data: {
            reference_number: "CS-CON-2026-0199",
            lookup_token: "tok-contact-199",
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

    const contactSteps: Step[] = [
      {
        title: "Contact",
        fields: [
          { name: "firstName", label: "First Name", required: true, maxLength: 75 },
          { name: "lastName", label: "Last Name", required: true, maxLength: 75 },
          { name: "email", label: "Email Address", type: "email", required: true },
          { name: "company", label: "Company Name", required: true, maxLength: 200 },
          { name: "phone", label: "Phone Number", type: "tel", required: true },
          {
            name: "enquiryType",
            label: "Relevant enquiry",
            type: "select",
            required: true,
            options: [{ value: "services", label: "Solutions & Delivery Services" }],
          },
          {
            name: "solutionInterest",
            label: "Which solution is this regarding?",
            type: "select",
            options: [{ value: "erp-solutions", label: "ERP Solutions" }],
          },
          {
            name: "message",
            label: "Project or enquiry description",
            type: "textarea",
            minLength: 5,
            maxLength: 5000,
            required: true,
          },
          {
            name: "consent",
            label: "I consent to Coral Swift reviewing this information.",
            type: "checkbox",
            required: true,
          },
        ],
      },
    ];

    render(
      <FormFlow
        formType="contact"
        submitPath="/api/v1/enquiries/contact"
        steps={contactSteps}
        layoutVariant="centered-card"
        headerTitle="How can we help?"
        headerDescription="Share your details and project requirements with us."
        submitLabel="Submit"
        endpointOverride="https://api.example.test/api/v1/enquiries/contact"
      />
    );

    expect(screen.getByRole("heading", { level: 1, name: "How can we help?" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy");

    const codeTrigger = screen.getByRole("combobox", {
      name: /Select country dialing code/i,
    });
    expect(codeTrigger).toHaveTextContent("+1");
    await user.click(codeTrigger);
    const options = within(
      screen.getByRole("listbox", { name: /Country dialing codes/i })
    ).getAllByRole("option");
    expect(options).toHaveLength(9);
    expect(options[0]).toHaveTextContent("India");
    expect(options[0]).toHaveTextContent("+91");
    await user.click(options[0]); // Select India (+91)
    expect(codeTrigger).toHaveTextContent("+91");

    await user.type(screen.getByLabelText(/First Name/i), "Priya");
    await user.type(screen.getByLabelText(/Last Name/i), "Nair");
    await user.type(screen.getByLabelText(/Email Address/i), "priya@corp.com");
    await user.type(screen.getByLabelText(/Company Name/i), "Corp Global");
    await user.type(screen.getByLabelText(/Phone Number/i), "9876543210");
    await user.selectOptions(screen.getByLabelText(/Relevant enquiry/i), "services");
    await user.selectOptions(screen.getByLabelText(/Which solution is this regarding\?/i), "erp-solutions");
    await user.type(screen.getByLabelText(/Project or enquiry description/i), "Need SAP S/4HANA delivery partner.");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: "Submit" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("CS-CON-2026-0199");
    });

    const submitted = JSON.parse(String(fetchSpy.mock.calls[0]?.[1]?.body));
    expect(submitted.full_name).toBe("Priya Nair");
    expect(submitted.phone).toBe("+919876543210");
    expect(submitted.country).toBe("IN");
    expect(submitted.message).toContain("Solution area: erp-solutions");
  });
});
