import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FormFlow from "@/components/FormFlow";
import PartnerApplicationClient, {
  PARTNER_APPLICATION_STEPS,
  PARTNER_REVIEW_FIELDS,
} from "@/components/PartnerApplicationClient";
import ContactPage from "@/app/contact/page";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(""),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Dedicated Partner Application flow & Contact separation", () => {
  it("keeps Contact page dropdown free of collaboration/partner application options", async () => {
    const jsx = await ContactPage();
    render(jsx);

    const enquirySelect = screen.getByLabelText(/Relevant enquiry/i);
    const options = within(enquirySelect).getAllByRole("option");
    const labels = options.map((o) => o.textContent?.trim());

    expect(labels).toContain("General enquiry");
    expect(labels).toContain("IT & business operations solution");
    expect(labels).not.toContain("Collaboration & delivery discussion");
  });

  it("renders Collaboration Application heading and removes the Proposed Eligibility Expectations section", () => {
    render(<PartnerApplicationClient />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Collaboration Application" })
    ).toBeInTheDocument();
    expect(screen.queryByText(/Proposed Eligibility Expectations/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Proposed Baseline/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Business History/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Team Strength/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Additional Assessment/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Proposed screening criteria only/i)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/do not constitute automated rejection or a guarantee of approval/i)
    ).not.toBeInTheDocument();
  });

  it("completes all 5 Partner Application steps, handles pathway conditionals, uploads evidence, supports review editing, and submits strict payload", async () => {
    const user = userEvent.setup({ delay: null });
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            success: true,
            message: "Uploaded",
            data: {
              document_id: "11111111-1111-4111-8111-111111111111",
              original_filename: "incorporation.pdf",
              content_type: "application/pdf",
              file_size: 1024,
              checksum_sha256: "abc",
              upload_status: "quarantined",
            },
          }),
          { status: 201, headers: { "content-type": "application/json" } }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            success: true,
            message: "Created",
            data: {
              reference_number: "CS-PTR-2026-0412",
              lookup_token: "tok-ptr-412",
              enquiry_type: "partner",
              status: "submitted",
              submitted_at: "2026-12-04T10:00:00Z",
              documents_attached: 1,
            },
          }),
          { status: 201, headers: { "content-type": "application/json" } }
        )
      );

    render(
      <FormFlow
        formType="partner-application"
        submitPath="/api/v1/enquiries/partner"
        uploadPurpose="partner_evidence"
        steps={PARTNER_APPLICATION_STEPS}
        reviewFields={PARTNER_REVIEW_FIELDS}
        reviewFieldsHeader="Declaration & Privacy Consent"
        reviewTitle="Review & Submit"
        reviewButtonLabel="Review & Submit"
        submitLabel="Submit Collaboration Application"
        layoutVariant="centered-card"
        endpointOverride="https://api.example.test/api/v1/enquiries/partner"
        uploadEndpointOverride="https://api.example.test/api/v1/documents/upload"
        botTokenOverride="bot-tok-123"
      />
    );

    // Step 1: Company Profile
    expect(screen.getByText(/Step 1 of 5/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Next step/i }));
    expect(screen.getByText(/Enter legal company name\./i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Legal Company Name/i), "Apex Delivery Pvt Ltd");
    await user.type(screen.getByLabelText(/Year Established/i), "2018");
    await user.type(screen.getByLabelText(/Company Website/i), "apexdelivery.in");
    await user.selectOptions(screen.getByLabelText(/^Country/i), "IN");
    await user.type(screen.getByLabelText(/Registered Address/i), "14 HITEC City, Hyderabad");
    await user.type(screen.getByLabelText(/Authorized Contact Name/i), "Rohan Verma");
    await user.type(screen.getByLabelText(/Designation/i), "Director of Operations");
    await user.type(screen.getByLabelText(/Business Email/i), "rohan@apexdelivery.in");
    await user.type(screen.getByLabelText(/Phone Number/i), "9876543210");
    await user.click(screen.getByRole("button", { name: /Next step/i }));

    // Step 2: Business Capabilities
    expect(screen.getByText(/Step 2 of 5/i)).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText(/Workforce \/ Employee Count/i), "50_to_100");
    await user.selectOptions(screen.getByLabelText(/Annual Turnover Range/i), "inr_2_to_10_crore");
    await user.click(screen.getByLabelText("ERP Solutions"));
    await user.type(screen.getByLabelText(/Service Portfolio/i), "SAP and cloud implementation services.");
    await user.type(screen.getByLabelText(/Client Experience/i), "Delivered multi-year enterprise ERP rollouts.");
    await user.type(screen.getByLabelText(/Infrastructure Summary/i), "120-seat facility with redundant dual-ISP setup.");
    await user.type(screen.getByLabelText(/Technical \/ Operational Capabilities/i), "ISO-aligned QA, CI/CD, and 24/7 support.");
    await user.click(screen.getByRole("button", { name: /Next step/i }));

    // Step 3: Preferred Engagement Model (conditional pathway questions)
    expect(screen.getByText(/Step 3 of 5/i)).toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: /Strategic Merger & Integration/i }));
    expect(
      screen.getByLabelText(/Strategic Objectives & Organizational Synergy/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: /Direct Project Engagement/i }));
    await user.type(
      screen.getByLabelText(/End-to-End Project Governance & Capacity Readiness/i),
      "Dedicated project managers and QA leads ready."
    );
    await user.click(screen.getByRole("button", { name: /Next step/i }));

    // Step 4: Supporting Documents (all 7 EvidenceCategory uploaders + 2 client references)
    expect(screen.getByText(/Step 4 of 5/i)).toBeInTheDocument();
    for (const label of [
      /Registration Proof/i,
      /Operating History \/ Incorporation Details/i,
      /Employee Strength Proof/i,
      /Financial Statements/i,
      /Service Portfolio/i,
      /Infrastructure Summary/i,
      /Client References \(Letters \/ Confirmations\)/i,
    ]) {
      expect(screen.getByLabelText(label)).toBeInTheDocument();
    }

    await user.type(document.getElementById("f-client_references-0-name")!, "Anita Rao");
    await user.type(document.getElementById("f-client_references-0-org")!, "GlobalFin Corp");
    await user.type(document.getElementById("f-client_references-0-contact")!, "anita@globalfin.com");
    await user.type(document.getElementById("f-client_references-1-name")!, "David Lee");
    await user.type(document.getElementById("f-client_references-1-org")!, "HealthBridge US");
    await user.type(document.getElementById("f-client_references-1-contact")!, "+15550192834");

    const file = new File(["dummy-pdf-content"], "incorporation.pdf", {
      type: "application/pdf",
    });
    await user.upload(document.getElementById("f-reg")!, file);
    expect(screen.getByText("incorporation.pdf")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^Review & Submit$/i }));

    // Step 5: Review & Submit + Edit verification
    expect(screen.getByText(/Step 5 of 5/i)).toBeInTheDocument();
    expect(screen.getByText("Apex Delivery Pvt Ltd")).toBeInTheDocument();
    expect(screen.getByText(/incorporation\.pdf/i)).toBeInTheDocument();

    // Edit Step 1 and come back preserving everything
    const editButtons = screen.getAllByRole("button", { name: "Edit" });
    await user.click(editButtons[0]);
    expect(screen.getByText(/Step 1 of 5/i)).toBeInTheDocument();
    await user.clear(screen.getByLabelText(/Designation/i));
    await user.type(screen.getByLabelText(/Designation/i), "Managing Director");
    await user.click(screen.getByRole("button", { name: /Next step/i }));
    await user.click(screen.getByRole("button", { name: /Next step/i }));
    await user.click(screen.getByRole("button", { name: /Next step/i }));
    await user.click(screen.getByRole("button", { name: /^Review & Submit$/i }));

    expect(screen.getByText("Managing Director")).toBeInTheDocument();

    // Agree and submit
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: "Submit Collaboration Application" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("CS-PTR-2026-0412");
    });

    expect(fetchSpy).toHaveBeenCalledTimes(2);
    const uploadCall = fetchSpy.mock.calls[0];
    expect(uploadCall?.[0]).toBe("https://api.example.test/api/v1/documents/upload");
    const uploadBody = uploadCall?.[1]?.body as FormData;
    expect(uploadBody.get("purpose")).toBe("partner_evidence");
    expect(uploadBody.get("category")).toBe("registration_proof");

    const submitCall = fetchSpy.mock.calls[1];
    expect(submitCall?.[0]).toBe("https://api.example.test/api/v1/enquiries/partner");
    const payload = JSON.parse(String(submitCall?.[1]?.body));

    expect(payload).toMatchObject({
      full_name: "Rohan Verma",
      designation: "Managing Director",
      business_email: "rohan@apexdelivery.in",
      phone: "+919876543210",
      country: "IN",
      company_country: "IN",
      company_name: "Apex Delivery Pvt Ltd",
      website: "https://apexdelivery.in",
      year_established: 2018,
      preferred_engagement_pathway: "direct_project_engagement",
      workforce_range: "50_to_100",
      turnover_range: "inr_2_to_10_crore",
      service_categories: ["erp"],
      privacy_consent: true,
      document_ids: ["11111111-1111-4111-8111-111111111111"],
    });
    expect(payload.client_references).toHaveLength(2);
    expect(payload.client_experience).toContain("[Service Portfolio]");
    expect(payload.client_experience).toContain("[Engagement Model Details]");
    expect(payload.infrastructure_summary).toContain("[Technical & Operational Capabilities]");
    // Ensure additionalProperties: false contract is honored cleanly
    expect(payload.servicePortfolio).toBeUndefined();
    expect(payload.technicalCapabilities).toBeUndefined();
    expect(payload.direct_delivery_notes).toBeUndefined();
  }, 15000);
});
