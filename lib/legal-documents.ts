export type LegalTextRun =
  | string
  | {
      bold: string;
    }
  | {
      label: string;
      href: string;
      external?: boolean;
      bold?: boolean;
    };

export type LegalBlock =
  | {
      type: "paragraph";
      runs: LegalTextRun[];
    }
  | {
      type: "subheading";
      text: string;
    }
  | {
      type: "bullets";
      items: LegalTextRun[][];
    }
  | {
      type: "ordered";
      items: LegalTextRun[][];
    }
  | {
      type: "table";
      caption?: string;
      headers: string[];
      rows: LegalTextRun[][][];
    };

export type LegalRichSection = {
  id?: string;
  partHeading?: string;
  heading: string;
  headingLevel?: "h2" | "h3";
  blocks: LegalBlock[];
};

const EMAIL_RUN: LegalTextRun = {
  label: "info@coralswift.com",
  href: "mailto:info@coralswift.com",
};

const SITE_RUN: LegalTextRun = {
  label: "https://coralswift.com",
  href: "https://coralswift.com",
  external: true,
  bold: true,
};

export const TERMS_AND_CONDITIONS_DOC = {
  title: "Terms & Conditions",
  eyebrow: "Legal & Governance",
  lastUpdated: "December 17, 2026",
  isFinalized: true,
  lead: "These Terms & Conditions govern your use of https://coralswift.com and the services CoralSwift Technologies LLC offers through it.",
  summary:
    "These Terms & Conditions (“Terms”) govern your use of https://coralswift.com (the “Website”) and the services we offer through it (the “Services”).",
  points: [] as string[],
  pendingItems: [] as string[],
  richSections: [
    {
      heading: "1. About these Terms",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "These Terms & Conditions (“Terms”) govern your use of ",
            SITE_RUN,
            " (the “Website”) and the services we offer through it (the “Services”). The Website is operated by ",
            { bold: "CoralSwift Technologies LLC" },
            ", a limited liability company registered in Wyoming, USA (“Coral Swift”, “we”, “us”, “our”).",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "By using the Website, or by ticking a box on one of our forms to accept these Terms, you agree to be bound by them. If you are using the Website on behalf of a company or other organization, you confirm that you are authorized to accept these Terms for it, and “you” includes that organization. If you do not agree, please do not use the Website.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "The Website and Services are intended for ",
            { bold: "businesses and their authorized representatives" },
            ". You must be at least 18 years old to use them.",
          ],
        },
      ],
    },
    {
      heading: "2. Our Services",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "Coral Swift connects international enterprise project requirements with delivery organizations in India and partner markets. Through the Website you can:",
          ],
        },
        {
          type: "bullets",
          items: [
            ["send business enquiries and check their status;"],
            ["request meetings with our team;"],
            ["submit project requirements for scoping;"],
            ["apply to join our partner ecosystem."],
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "No commitment from a submission." },
            " Submitting a form does not create a contract, partnership or engagement. We do not guarantee that we will respond in a set time, accept a partner application, find a delivery organization for a project, or that any opportunity will result in work.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Separate agreements." },
            " Any actual project, partnership, subcontracting, merger or other engagement will be governed by a separate written agreement signed by the parties. If that agreement conflicts with these Terms, the separate agreement applies.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Collaboration Guidelines." },
            " If you become an approved partner, delivery organization or client, our ",
            { label: "Collaboration Guidelines", href: "/collaboration-guidelines" },
            " also apply to how we work together, unless your signed agreement says otherwise.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "We may change, suspend or discontinue any part of the Website or Services at any time.",
          ],
        },
      ],
    },
    {
      heading: "3. Your submissions",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "When you submit an enquiry, meeting request, project requirement, partner application, document or any other information (“Submissions”), you confirm that:",
          ],
        },
        {
          type: "bullets",
          items: [
            [
              "the information is accurate, complete and up to date, and you will tell us if it changes;",
            ],
            [
              "you have the right to share it, including any information about your colleagues or references;",
            ],
            [
              "it does not infringe anyone’s rights or break any law or confidentiality obligation.",
            ],
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Do not submit sensitive personal records." },
            " Our forms are for business information only. Do not submit personal health records or protected health information (PHI), payment card data, bank account details, government ID numbers, or other individuals’ personal records. We may delete any such information without notice.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "You keep ownership of your Submissions. You give us a non-exclusive, royalty-free license to use, copy and share them as needed to review your request, provide the Services, and carry out due diligence, as described in our ",
            { label: "Privacy Policy", href: "/privacy" },
            ".",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "Keep your enquiry reference number and lookup token confidential. You are responsible for any use of them.",
          ],
        },
      ],
    },
    {
      heading: "4. Acceptable use",
      blocks: [
        {
          type: "paragraph",
          runs: ["You agree not to:"],
        },
        {
          type: "bullets",
          items: [
            [
              "use the Website for any unlawful, fraudulent or misleading purpose, including posing as another person or company;",
            ],
            [
              "submit false, inaccurate or misleading information, or apply as a partner without the authority to do so;",
            ],
            ["send spam, unsolicited advertising or non-business enquiries;"],
            ["upload viruses, malware or any harmful code;"],
            [
              "try to bypass our anti-bot checks or security, or gain unauthorized access to any part of the Website, our systems or other people’s data;",
            ],
            [
              "scrape, copy or harvest content or data from the Website using automated tools without our written permission;",
            ],
            ["interfere with or overload the Website or its infrastructure."],
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Compliance with US law." },
            " You confirm that you, and any organization you represent, are not on any US government sanctions or restricted-party list (including the OFAC Specially Designated Nationals list), and are not located in a country subject to comprehensive US sanctions. You will comply with all applicable anti-corruption laws (including the US Foreign Corrupt Practices Act and India’s Prevention of Corruption Act), sanctions and export control laws when using the Services.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "We may refuse, delete or ignore any Submission, and block access to the Website, if we reasonably believe you have broken these Terms.",
          ],
        },
      ],
    },
    {
      heading: "5. Confidentiality and non-circumvention",
      blocks: [
        {
          type: "paragraph",
          runs: [
            { bold: "Confidentiality." },
            " We use reasonable measures to keep the business information in your Submissions confidential. We share it only as needed to provide the Services, for example with shortlisted delivery organizations or prospective clients with your agreement, and as described in our ",
            { label: "Privacy Policy", href: "/privacy" },
            ". Please do not include trade secrets or highly sensitive information in a Website form. If detailed confidential information is needed, we will put a non-disclosure agreement (NDA) in place first.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Non-circumvention." },
            " If we introduce you to a client, delivery organization or partner, you agree, to the extent permitted by applicable law, not to bypass Coral Swift to deal directly with them about the opportunity we introduced, for 12 months after the introduction, unless we agree in writing or a separate signed agreement says otherwise.",
          ],
        },
      ],
    },
    {
      heading: "6. Intellectual property",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "The Website and its content, including text, graphics, logos, the Coral Swift name and brand, page layouts and software, are owned by or licensed to CoralSwift Technologies LLC and are protected by intellectual property laws.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "You may view and print pages from the Website for your own internal business purposes. You may not copy, modify, distribute, sell or republish any part of the Website, or use our name or logo, without our prior written permission.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "Other company names and logos shown on the Website belong to their respective owners.",
          ],
        },
      ],
    },
    {
      heading: "7. Third-party links and privacy",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "The Website may contain links to third-party websites or services that we do not control. We are not responsible for their content, policies or practices, and you use them at your own risk.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "Our ",
            { label: "Privacy Policy", href: "/privacy" },
            " and ",
            { label: "Data Protection Notice", href: "/data-protection" },
            " explain how we collect and use personal information, and our ",
            { label: "Cookie Policy", href: "/cookies" },
            " explains our use of cookies. They form part of these Terms.",
          ],
        },
      ],
    },
    {
      heading: "8. Disclaimers, liability and indemnity",
      blocks: [
        {
          type: "paragraph",
          runs: [
            { bold: "Disclaimer." },
            " THE WEBSITE AND ITS CONTENT ARE PROVIDED “AS IS” AND “AS AVAILABLE”, FOR GENERAL INFORMATION ONLY. TO THE FULLEST EXTENT PERMITTED BY LAW, WE MAKE NO WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, ACCURACY, AVAILABILITY, FITNESS FOR A PARTICULAR PURPOSE OR NON-INFRINGEMENT. WE DO NOT GUARANTEE THAT THE WEBSITE WILL BE UNINTERRUPTED, SECURE OR ERROR-FREE.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Third parties we introduce." },
            " We may screen delivery organizations and partners, but we do not guarantee their work, conduct, financial standing or results. You are responsible for your own due diligence and for the agreements you make with them.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Limitation of liability." },
            " TO THE FULLEST EXTENT PERMITTED BY LAW, CORAL SWIFT AND ITS MEMBERS, MANAGERS, OFFICERS, EMPLOYEES AND PARTNERS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, REVENUE, BUSINESS, DATA OR GOODWILL, ARISING FROM YOUR USE OF THE WEBSITE OR SERVICES. OUR TOTAL LIABILITY FOR ANY CLAIM RELATING TO THE WEBSITE OR THESE TERMS IS LIMITED TO ",
            { bold: "US$100" },
            ". This does not limit liability for fraud, gross negligence or willful misconduct, or any other liability that cannot be limited by law.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Indemnity." },
            " You agree to indemnify and hold Coral Swift and its members, managers, officers and employees harmless from any claims, losses and costs (including reasonable legal fees) arising from your Submissions, your breach of these Terms, or your violation of any law or third-party right.",
          ],
        },
      ],
    },
    {
      heading: "9. Termination, governing law and disputes",
      blocks: [
        {
          type: "paragraph",
          runs: [
            { bold: "Termination." },
            " We may suspend or end your access to the Website at any time, without notice, if you break these Terms. Sections 3, 5, 6, 8, 9 and 10 continue to apply after your access ends.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Governing law." },
            " These Terms are governed by the laws of the ",
            { bold: "State of Wyoming, USA" },
            ", without regard to its conflict-of-law rules.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Disputes." },
            " If a dispute arises, please contact us first at ",
            EMAIL_RUN,
            ", and we will try to resolve it informally within 30 days. If it is not resolved, it will be decided exclusively by the state or federal courts located in Wyoming, and you and we consent to their jurisdiction. Either party may still seek urgent injunctive relief in any competent court. TO THE FULLEST EXTENT PERMITTED BY LAW, YOU AND WE EACH WAIVE ANY RIGHT TO A JURY TRIAL IN ANY DISPUTE RELATING TO THESE TERMS OR THE WEBSITE.",
          ],
        },
      ],
    },
    {
      heading: "10. General",
      blocks: [
        {
          type: "bullets",
          items: [
            [
              { bold: "Changes to these Terms." },
              " We may update these Terms from time to time. We will change the “Last updated” date above. For material changes, we will post a clear notice on the Website before they take effect. Your continued use of the Website after that means you accept the updated Terms.",
            ],
            [
              { bold: "Entire agreement." },
              " These Terms, together with our ",
              { label: "Privacy Policy", href: "/privacy" },
              ", ",
              { label: "Data Protection Notice", href: "/data-protection" },
              ", ",
              { label: "Cookie Policy", href: "/cookies" },
              " and, where they apply, our ",
              { label: "Collaboration Guidelines", href: "/collaboration-guidelines" },
              ", are the entire agreement between you and us about the Website, unless a separate signed agreement applies.",
            ],
            [
              { bold: "Severability." },
              " If any part of these Terms is found invalid or unenforceable, the rest remains in effect.",
            ],
            [
              { bold: "No waiver." },
              " If we do not enforce a right, that does not mean we give it up.",
            ],
            [
              { bold: "Assignment." },
              " You may not transfer your rights under these Terms without our written consent. We may assign them, for example as part of a merger or reorganization.",
            ],
            [
              { bold: "Force majeure." },
              " We are not liable for delays or failures caused by events beyond our reasonable control.",
            ],
            [
              { bold: "Relationship of the parties." },
              " Nothing in these Terms creates a partnership, joint venture, agency or employment relationship between you and Coral Swift. Use of the word “partner” on the Website describes a business relationship only.",
            ],
            [
              { bold: "Notices." },
              " We may send you notices by email to the address you gave us, and you agree that electronic communications satisfy any legal requirement for communications to be in writing. You must send legal notices to us at ",
              EMAIL_RUN,
              " and to our US registered office.",
            ],
            [
              { bold: "Language." },
              " These Terms are written in English. If they are translated, the English version prevails.",
            ],
          ],
        },
      ],
    },
    {
      heading: "11. Contact us",
      blocks: [
        {
          type: "bullets",
          items: [
            [{ bold: "Email:" }, " ", EMAIL_RUN],
            [
              { bold: "US registered office:" },
              " CoralSwift Technologies LLC, 30 N Gould St #62633, Sheridan, Wyoming 82801, USA",
            ],
            [
              { bold: "India office:" },
              " JQ Chambers, Dr No. 3-50/5, Plot No. 5, Serilingampalle (M), Gachibowli, Hyderabad, Telangana 500032, India",
            ],
          ],
        },
      ],
    },
  ] satisfies LegalRichSection[],
};

export const PRIVACY_POLICY_DOC = {
  title: "Privacy Policy",
  eyebrow: "Legal & Governance",
  lastUpdated: "December 17, 2026",
  isFinalized: true,
  lead: "How CoralSwift Technologies LLC collects, uses, shares and protects personal information when you visit https://coralswift.com or use our Services.",
  summary:
    "This Privacy Policy explains how CoralSwift Technologies LLC (“Coral Swift”, “we”, “us”, “our”) collects, uses, shares and protects personal information when you visit https://coralswift.com (the “Website”) and use our Services.",
  points: [] as string[],
  pendingItems: [] as string[],
  richSections: [
    {
      heading: "1. Who we are",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "This Privacy Policy explains how ",
            { bold: "CoralSwift Technologies LLC" },
            " (“Coral Swift”, “we”, “us”, “our”) collects, uses, shares and protects personal information when you visit ",
            SITE_RUN,
            " (the “Website”), send us an enquiry, request a meeting, submit a project requirement, or apply to join our partner ecosystem (together, the “Services”).",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "Coral Swift connects international enterprise project requirements with delivery organizations in India and partner markets. Our Website and Services are intended for ",
            { bold: "businesses and their representatives" },
            ".",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "CoralSwift Technologies LLC, a limited liability company registered in Wyoming, USA, is the ",
            { bold: "data controller" },
            " for the personal information described in this policy. Where our India office processes personal data, CoralSwift Technologies LLC acts as the ",
            { bold: "Data Fiduciary" },
            " under India’s Digital Personal Data Protection Act, 2023 (“DPDP Act”).",
          ],
        },
        {
          type: "bullets",
          items: [
            [
              { bold: "Registered office (USA):" },
              " 30 N Gould St #62633, Sheridan, Wyoming 82801, USA",
            ],
            [
              { bold: "India office:" },
              " JQ Chambers, Dr No. 3-50/5, Plot No. 5, Serilingampalle (M), Gachibowli, Hyderabad, Telangana 500032, India",
            ],
            [
              { bold: "Privacy and Grievance Officer:" },
              " ",
              EMAIL_RUN,
              " (subject line: “Privacy”)",
            ],
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Client project data." },
            " When we or our delivery partners perform IT or business-operations work for a client (for example medical coding, KYC or back-office processing), any personal data inside that work is processed on the client’s instructions under a separate contract. That data is governed by the client’s own privacy notice and our agreement with them, not by this policy. Where that work involves protected health information (PHI) under the US Health Insurance Portability and Accountability Act (HIPAA), we and our delivery partners process it only under a Business Associate Agreement (BAA) or subcontractor agreement with the client.",
          ],
        },
      ],
    },
    {
      heading: "2. Information we collect",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "We collect business contact and company information that you choose to give us through our forms, plus limited technical data needed to run and secure the Website.",
          ],
        },
        {
          type: "table",
          caption: "Categories of personal and business information collected",
          headers: ["Where", "What we collect"],
          rows: [
            [
              ["Contact and enquiry form"],
              [
                "Enquiry type, full name, email, phone number, company name, designation, country and your message",
              ],
            ],
            [
              ["Request a meeting"],
              [
                "Name, email, phone, company, designation, country, preferred time zone, preferred meeting slots and meeting agenda",
              ],
            ],
            [
              ["Scope a project requirement"],
              [
                "Your contact details and the details of the project you describe (scope, services needed, timelines)",
              ],
            ],
            [
              ["Partner application"],
              [
                "Legal company name, year established, country, corporate website, registered address; authorized contact’s name, designation, email, phone and country; team size, services, infrastructure, supporting documents and references",
              ],
            ],
            [
              ["Enquiry status check"],
              [
                "The reference number and confidential lookup token issued when you submit a form",
              ],
            ],
            [
              ["Privacy requests"],
              [
                "The details you provide to access, correct or delete your information, and the email address we use to verify the request",
              ],
            ],
            [
              ["Automatically, on every visit"],
              [
                "IP address, browser and device type, pages visited, date and time, and anti-bot verification signals used to protect our forms",
              ],
            ],
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Information from other sources." },
            " When we review a partner application or a project opportunity, we may also receive business information about you from your colleagues, the references you name, our partners, and public sources such as company registries, business directories and professional networking sites.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "Please do not send us sensitive personal records." },
            " Our forms are for business information only. Do not submit personal health records or PHI, payment card data, bank account details, government ID numbers or other individuals’ personal records through the Website. If such information is sent to us by mistake, we will delete it.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "We do not collect payment information through the Website, and we do not offer user accounts or social sign-in.",
          ],
        },
      ],
    },
    {
      heading: "3. How we use your information",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "We use personal information only for the purposes below. For each purpose we list the legal basis we rely on under the EU and UK GDPR. Under India’s DPDP Act, we rely on your consent or on other legitimate uses the Act permits.",
          ],
        },
        {
          type: "table",
          caption: "Purposes and legal bases for processing",
          headers: ["Purpose", "Examples", "Legal basis"],
          rows: [
            [
              ["Respond to enquiries"],
              [
                "Reply to your message, route it to the right coordinator, show its status",
              ],
              [
                "Steps you ask us to take before a contract; your consent (given on the form)",
              ],
            ],
            [
              ["Arrange meetings"],
              ["Confirm a slot, send calendar invites and reminders"],
              ["Steps before a contract; your consent"],
            ],
            [
              ["Assess project requirements"],
              [
                "Understand your scope and match it with suitable delivery organizations",
              ],
              ["Steps before a contract; your consent"],
            ],
            [
              ["Review partner applications"],
              [
                "Screen eligibility, assess capability, perform due diligence and onboarding",
              ],
              [
                "Your consent; legitimate interests in selecting reliable partners",
              ],
            ],
            [
              ["Manage business relationships"],
              [
                "Communicate about ongoing projects, partnerships and agreements",
              ],
              ["Performance of a contract; legitimate interests"],
            ],
            [
              ["Protect the Website"],
              [
                "Block spam and bots, prevent fraud and misuse, keep systems secure",
              ],
              ["Legitimate interests; legal obligation"],
            ],
            [
              ["Meet legal obligations"],
              [
                "Keep business records, respond to lawful requests from authorities",
              ],
              ["Legal obligation"],
            ],
          ],
        },
        {
          type: "paragraph",
          runs: [
            "We will only send you marketing or newsletter emails if you separately agree to receive them. You can withdraw any consent at any time by emailing ",
            EMAIL_RUN,
            ". Withdrawing consent does not affect processing we carried out before you withdrew it.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "We do not make decisions about you based solely on automated processing that have legal or similarly significant effects.",
          ],
        },
      ],
    },
    {
      heading: "4. Cookies",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "We currently use only ",
            { bold: "strictly necessary cookies" },
            " and similar technologies. They keep the Website secure, power our anti-bot verification, and let you save a partially completed form and continue later.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "We do ",
            { bold: "not" },
            " currently use analytics, advertising or social-media tracking cookies. If we add them in the future, we will update this policy and our Cookie Policy, and ask for your consent first where the law requires it.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "You can block or delete cookies in your browser settings, but some parts of the Website, such as our forms, may then stop working. For more detail, see our ",
            { label: "Cookie Policy", href: "/cookies" },
            ".",
          ],
        },
      ],
    },
    {
      heading: "5. How we share your information",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "We ",
            { bold: "do not sell" },
            " personal information, and we do not share it for targeted or cross-context behavioral advertising. We share it only as follows:",
          ],
        },
        {
          type: "bullets",
          items: [
            [
              { bold: "Delivery organizations and clients." },
              " Connecting project requirements with delivery partners is the core of our Services. With your agreement, we share relevant business details from a project requirement with shortlisted delivery organizations, and relevant details from a partner application with prospective clients. Recipients must keep this information confidential and use it only to evaluate the opportunity, as set out in our ",
              {
                label: "Collaboration Guidelines",
                href: "/collaboration-guidelines",
              },
              ".",
            ],
            [
              { bold: "VPD Technologies (India)" },
              ", our delivery partner, where your enquiry, project or partnership is handled together with them. VPD Technologies is bound by confidentiality and data protection obligations to us.",
            ],
            [
              { bold: "Service providers" },
              " who process data on our behalf under contract, including website hosting, anti-bot and form-security services, and business email and calendar tools. They may only use the data to provide their services to us.",
            ],
            [
              { bold: "Professional advisers" },
              " such as lawyers, auditors and accountants, under a duty of confidentiality.",
            ],
            [
              { bold: "Legal reasons:" },
              " when required by law, court order or a valid request from a government authority, or to protect the rights, property or safety of Coral Swift, our partners or others.",
            ],
            [
              { bold: "Business transfers:" },
              " if we are involved in a merger, integration, acquisition or sale of assets, your information may pass to the new entity, which will remain bound by this policy.",
            ],
          ],
        },
      ],
    },
    {
      heading: "6. International data transfers",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "Coral Swift is registered in the ",
            { bold: "United States" },
            ", with an office in ",
            { bold: "India" },
            ", and we work with clients and partners around the world. Your information may be stored or processed in the United States, in India, and in the countries where our clients and delivery partners are located.",
          ],
        },
        {
          type: "bullets",
          items: [
            [
              "Transfers between our US and India operations are protected by our internal policies and security measures. Personal data processed in India is handled in line with the DPDP Act, including any restrictions the Government of India places on transfers to particular countries.",
            ],
            [
              "When we transfer personal information from the EEA, UK or Switzerland, we rely on an ",
              { bold: "adequacy decision" },
              " where one exists (including the EU-U.S. Data Privacy Framework, where a recipient is certified), or on the EU ",
              { bold: "Standard Contractual Clauses" },
              " and the UK International Data Transfer Addendum.",
            ],
          ],
        },
        {
          type: "paragraph",
          runs: [
            "You can ask for more information about these safeguards by emailing ",
            EMAIL_RUN,
            ".",
          ],
        },
      ],
    },
    {
      heading: "7. How long we keep your information",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "We keep personal information only as long as we need it for the purposes in this policy, or as the law requires.",
          ],
        },
        {
          type: "table",
          caption: "Retention periods by information category",
          headers: ["Information", "How long we keep it"],
          rows: [
            [
              ["Enquiries and meeting requests"],
              ["24 months after our last contact with you"],
            ],
            [
              ["Project requirements that do not lead to an engagement"],
              ["24 months after submission"],
            ],
            [
              ["Partner applications not approved"],
              ["12 months after our decision"],
            ],
            [
              ["Approved partners and active clients"],
              ["For the length of the relationship, plus 3 years"],
            ],
            [
              ["Contracts, invoices and records required by US or Indian law"],
              ["8 years, or longer if the law requires"],
            ],
            [["Website security and server logs"], ["12 months"]],
            [["Privacy requests and our responses"], ["3 years"]],
          ],
        },
        {
          type: "paragraph",
          runs: [
            "When we no longer need the information, we securely delete or anonymize it. Under the DPDP Act, we will also erase your data once you withdraw consent, unless we must keep it to meet a legal obligation.",
          ],
        },
      ],
    },
    {
      heading: "8. How we protect your information",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "We use reasonable technical and organizational security measures, including:",
          ],
        },
        {
          type: "bullets",
          items: [
            ["encryption in transit (HTTPS/TLS) across the Website;"],
            ["anti-bot verification on our forms;"],
            [
              "private, access-restricted storage for documents submitted with partner applications;",
            ],
            [
              "confidential lookup tokens, so only you can check the status of your enquiry;",
            ],
            [
              "access limited to staff and coordinators who need the information for their work;",
            ],
            [
              "confidentiality and data protection obligations on our delivery partners and service providers.",
            ],
          ],
        },
        {
          type: "paragraph",
          runs: [
            "No system is completely secure. If a personal data breach occurs, we will notify affected individuals and the relevant authorities as required by law, including under US state data breach laws, to the Data Protection Board of India, and, where applicable, to EU or UK supervisory authorities.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "Please keep your enquiry lookup token confidential, and do not share it with others.",
          ],
        },
      ],
    },
    {
      heading: "9. Your privacy rights",
      blocks: [
        {
          type: "paragraph",
          runs: ["Depending on where you live, you may have the right to:"],
        },
        {
          type: "bullets",
          items: [
            [
              { bold: "Access" },
              " the personal information we hold about you, and a summary of how we use and share it.",
            ],
            [
              { bold: "Correct, complete or update" },
              " information that is inaccurate or incomplete.",
            ],
            [{ bold: "Erase" }, " your personal information."],
            [
              { bold: "Withdraw consent" },
              " at any time, as easily as you gave it.",
            ],
            [
              { bold: "Restrict or object" },
              " to certain processing, including any direct marketing.",
            ],
            [
              { bold: "Data portability:" },
              " receive your information in a portable format.",
            ],
            [
              { bold: "Nominate" },
              " another person to exercise your rights if you die or become incapable (available under India’s DPDP Act).",
            ],
            [
              { bold: "Raise a grievance" },
              " with us, and complain to your data protection authority.",
            ],
          ],
        },
        {
          type: "paragraph",
          runs: [
            { bold: "How to make a request:" },
            " use the ",
            { label: "privacy request form", href: "#privacy-request" },
            " on our Privacy Policy page, or email ",
            EMAIL_RUN,
            ". We will verify your request through the email address you provide before acting on it.",
          ],
        },
        {
          type: "paragraph",
          runs: [
            "We will respond within the time required by applicable law (for example, one month under the GDPR, or 45 days under California law). We will not treat you differently for exercising your rights.",
          ],
        },
      ],
    },
    {
      heading: "10. Additional information for specific regions",
      blocks: [
        {
          type: "subheading",
          text: "United States (California and other state privacy laws)",
        },
        {
          type: "paragraph",
          runs: [
            "Where these laws apply to us, residents of California and other US states with consumer privacy laws have the right to know, access, correct and delete their personal information. In the past 12 months we collected identifiers, professional or employment-related information (such as company and designation), and internet activity on our Website. We do not sell personal information, share it for cross-context behavioral advertising, or use sensitive personal information to infer characteristics. If we deny your request, you may appeal by emailing ",
            EMAIL_RUN,
            " with the subject “Privacy Appeal”.",
          ],
        },
        {
          type: "subheading",
          text: "India (Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025)",
        },
        {
          type: "paragraph",
          runs: [
            "We process your personal data in India on the basis of the consent you give on our forms, or for other legitimate uses permitted by the Act. You may exercise the rights in Section 9 and raise a grievance with our Privacy and Grievance Officer at ",
            EMAIL_RUN,
            ". If you are not satisfied with our response, you may complain to the Data Protection Board of India.",
          ],
        },
        {
          type: "subheading",
          text: "European Economic Area, United Kingdom and Switzerland (GDPR, UK GDPR, Swiss FADP)",
        },
        {
          type: "paragraph",
          runs: [
            "You have the rights listed in Section 9, and our legal bases are set out in Section 3. You may complain to the data protection authority where you live or work. In the UK, this is the Information Commissioner’s Office (ICO).",
          ],
        },
        {
          type: "subheading",
          text: "Other countries",
        },
        {
          type: "paragraph",
          runs: [
            "If you live in another country with data protection laws, such as Canada, Brazil, Australia, Singapore or the UAE, you may have similar rights. Contact us at ",
            EMAIL_RUN,
            " and we will respond in line with your local law.",
          ],
        },
      ],
    },
    {
      heading: "11. Children’s privacy",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "Our Website and Services are for businesses and are not directed to anyone under 18. We do not knowingly collect personal information from children. If you believe a child has submitted information to us, email ",
            EMAIL_RUN,
            " and we will delete it.",
          ],
        },
      ],
    },
    {
      heading: "12. Changes to this policy",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "We may update this Privacy Policy from time to time. We will change the “Last updated” date at the top, and for significant changes we will post a clear notice on the Website before they take effect.",
          ],
        },
      ],
    },
    {
      heading: "13. Contact us",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "For questions about this policy, to exercise your rights, or to raise a grievance, contact:",
          ],
        },
        {
          type: "bullets",
          items: [
            [
              { bold: "Privacy and Grievance Officer:" },
              " ",
              EMAIL_RUN,
              " (subject line: “Privacy”)",
            ],
            [
              { bold: "US registered office:" },
              " CoralSwift Technologies LLC, 30 N Gould St #62633, Sheridan, Wyoming 82801, USA",
            ],
            [
              { bold: "India office:" },
              " JQ Chambers, Dr No. 3-50/5, Plot No. 5, Serilingampalle (M), Gachibowli, Hyderabad, Telangana 500032, India",
            ],
            [
              { bold: "Online:" },
              " the ",
              { label: "privacy request form", href: "#privacy-request" },
              " on our Privacy Policy page, or our ",
              { label: "Contact page", href: "/contact" },
            ],
          ],
        },
        {
          type: "paragraph",
          runs: [
            "See also our ",
            { label: "Terms & Conditions", href: "/terms" },
            ", ",
            { label: "Cookie Policy", href: "/cookies" },
            ", ",
            { label: "Data Protection Notice", href: "/data-protection" },
            " and ",
            { label: "Collaboration Guidelines", href: "/collaboration-guidelines" },
            ".",
          ],
        },
      ],
    },
  ] satisfies LegalRichSection[],
};

export const DATA_PROTECTION_NOTICE_DOC = {
  title: "Data Protection Notice",
  eyebrow: "Legal & Governance",
  lastUpdated: "December 17, 2026",
  isFinalized: true,
  lead: "This notice gives a short summary of how CoralSwift Technologies LLC handles personal data, and how we protect client data in project work.",
  summary:
    "This notice gives a short summary of how CoralSwift Technologies LLC (“Coral Swift”, “we”, “us”) handles personal data, and how we protect client data in project work. It is shown when you submit a form on https://coralswift.com, and is required under India’s Digital Personal Data Protection Act, 2023 (“DPDP Act”) and DPDP Rules, 2025, the EU and UK GDPR, and US state privacy laws. For full details, see our Privacy Policy.",
  introRuns: [
    "This notice gives a short summary of how ",
    { bold: "CoralSwift Technologies LLC" },
    " (“Coral Swift”, “we”, “us”) handles personal data, and how we protect client data in project work. It is shown when you submit a form on ",
    SITE_RUN,
    ", and is required under India’s Digital Personal Data Protection Act, 2023 (“DPDP Act”) and DPDP Rules, 2025, the EU and UK GDPR, and US state privacy laws. For full details, see our ",
    { label: "Privacy Policy", href: "/privacy" },
    ".",
  ] satisfies LegalTextRun[],
  points: [] as string[],
  pendingItems: [] as string[],
  richSections: [
    {
      partHeading: "Part A: Data you give us on our Website",
      heading: "1. Who is responsible",
      headingLevel: "h3",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "CoralSwift Technologies LLC, 30 N Gould St #62633, Sheridan, Wyoming 82801, USA, with an office at JQ Chambers, Gachibowli, Hyderabad, Telangana 500032, India. We are the data controller and, under the DPDP Act, the Data Fiduciary for this data.",
          ],
        },
      ],
    },
    {
      heading: "2. What we collect",
      headingLevel: "h3",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "Business contact details (name, email, phone, company, designation, country), the details of your enquiry, meeting request, project requirement or partner application, any documents you upload, and basic technical data (IP address, browser, anti-bot signals).",
          ],
        },
      ],
    },
    {
      heading: "3. Why we collect it",
      headingLevel: "h3",
      blocks: [
        {
          type: "bullets",
          items: [
            ["to respond to your enquiry and arrange meetings;"],
            ["to scope your project and match it with suitable delivery partners;"],
            ["to review and onboard partner applications;"],
            ["to keep the Website and our forms secure."],
          ],
        },
        {
          type: "paragraph",
          runs: [
            "We use your data only for these purposes. We do not sell it, and we do not send marketing emails unless you separately agree.",
          ],
        },
      ],
    },
    {
      heading: "4. Who we share it with",
      headingLevel: "h3",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "With your agreement, shortlisted delivery partners or prospective clients for the opportunity, our delivery partner VPD Technologies (India) where it is involved, our service providers (hosting, email, form security), and professional advisers or authorities where the law requires. All are bound by confidentiality.",
          ],
        },
      ],
    },
    {
      heading: "5. Where it is processed",
      headingLevel: "h3",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "In the United States, India, and the countries of the clients and partners involved in your opportunity, with the safeguards described in our ",
            { label: "Privacy Policy", href: "/privacy" },
            ".",
          ],
        },
      ],
    },
    {
      heading: "6. How long we keep it",
      headingLevel: "h3",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "Enquiries and project requirements: up to 24 months. Partner applications not approved: 12 months. Approved partners and clients: for the relationship plus 3 years. Legal and financial records: 8 years or as the law requires.",
          ],
        },
      ],
    },
    {
      heading: "7. Your consent and rights",
      headingLevel: "h3",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "By ticking the consent box on our form, you agree to us processing your data for the purposes above. You can withdraw your consent at any time, as easily as you gave it, by emailing ",
            EMAIL_RUN,
            ". You also have the right to access, correct, update and erase your data, to nominate someone to act for you (under the DPDP Act), and to raise a grievance.",
          ],
        },
      ],
    },
    {
      heading: "8. Grievances and complaints",
      headingLevel: "h3",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "Contact our ",
            { bold: "Privacy and Grievance Officer" },
            " at ",
            EMAIL_RUN,
            " (subject line: “Privacy”). We will acknowledge your grievance promptly and respond within the time the law requires. If you are not satisfied, you may complain to the ",
            { bold: "Data Protection Board of India" },
            ", or to the data protection authority in your country (for example, the ICO in the UK).",
          ],
        },
      ],
    },
    {
      heading: "Part B: How we protect client data in project work",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "When we and our delivery partners process personal data for a client (for example in medical coding, KYC or back-office work), we act on the client’s instructions under a written contract. Our commitments are:",
          ],
        },
        {
          type: "bullets",
          items: [
            [
              { bold: "Contracts first." },
              " Data protection terms are signed before any personal data is shared. For protected health information (PHI), we sign a HIPAA ",
              { bold: "Business Associate Agreement (BAA)" },
              ", and our delivery partners sign matching subcontractor agreements.",
            ],
            [
              { bold: "Purpose limitation." },
              " Client data is used only for the agreed work, and never for our own purposes.",
            ],
            [
              { bold: "Access control." },
              " Only named, trained staff who need the data for the work can access it. Access is removed when they leave the project.",
            ],
            [
              { bold: "Secure systems." },
              " Work is done on secured, access-controlled systems with encryption in transit and at rest, and without personal devices, USB drives or personal email.",
            ],
            [
              { bold: "Approved locations." },
              " Data stays in the locations and systems approved in the contract.",
            ],
            [
              { bold: "Trained, bound staff." },
              " Staff sign confidentiality undertakings and receive data protection and security training.",
            ],
            [
              { bold: "Vetted partners." },
              " Delivery partners are screened before approval, must follow our ",
              {
                label: "Collaboration Guidelines",
                href: "/collaboration-guidelines",
              },
              ", and may not subcontract without written approval.",
            ],
            [
              { bold: "Breach response." },
              " Partners must report any suspected incident to us within 24 hours. We notify the client without undue delay so it can meet its own legal duties, including under HIPAA, the DPDP Act and the GDPR.",
            ],
            [
              { bold: "Return or deletion." },
              " At the end of an engagement, client data is returned or securely deleted, as the contract requires, and this is confirmed in writing on request.",
            ],
          ],
        },
      ],
    },
    {
      heading: "Contact",
      blocks: [
        {
          type: "bullets",
          items: [
            [{ bold: "Privacy and Grievance Officer:" }, " ", EMAIL_RUN],
            [
              { bold: "US registered office:" },
              " CoralSwift Technologies LLC, 30 N Gould St #62633, Sheridan, Wyoming 82801, USA",
            ],
            [
              { bold: "India office:" },
              " JQ Chambers, Dr No. 3-50/5, Plot No. 5, Serilingampalle (M), Gachibowli, Hyderabad, Telangana 500032, India",
            ],
          ],
        },
        {
          type: "paragraph",
          runs: [
            "See also our ",
            { label: "Privacy Policy", href: "/privacy" },
            ", ",
            { label: "Terms & Conditions", href: "/terms" },
            ", ",
            { label: "Cookie Policy", href: "/cookies" },
            " and ",
            { label: "Collaboration Guidelines", href: "/collaboration-guidelines" },
            ".",
          ],
        },
      ],
    },
  ] satisfies LegalRichSection[],
};

export const COLLABORATION_GUIDELINES_DOC = {
  title: "Collaboration Guidelines",
  eyebrow: "Legal & Governance",
  lastUpdated: "December 17, 2026",
  isFinalized: true,
  lead: "Standards and expectations setting out how CoralSwift Technologies LLC works with clients, delivery partners, and referral or channel partners.",
  summary:
    "These Collaboration Guidelines set out how CoralSwift Technologies LLC (“Coral Swift”, “we”, “us”) works with the organizations in our ecosystem.",
  points: [] as string[],
  pendingItems: [] as string[],
  richSections: [
    {
      heading: "1. Purpose and who these apply to",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "These Collaboration Guidelines set out how ",
            { bold: "CoralSwift Technologies LLC" },
            " (“Coral Swift”, “we”, “us”) works with the organizations in our ecosystem:",
          ],
        },
        {
          type: "bullets",
          items: [
            [{ bold: "Clients" }, " who bring project requirements to us;"],
            [
              { bold: "Delivery partners" },
              ", the organizations in India and partner markets that carry out project work;",
            ],
            [
              { bold: "Referral and channel partners" },
              " who introduce opportunities to us.",
            ],
          ],
        },
        {
          type: "paragraph",
          runs: [
            "They apply from the time an organization is approved as a partner or engaged as a client. They sit alongside our ",
            { label: "Terms & Conditions", href: "/terms" },
            ", ",
            { label: "Privacy Policy", href: "/privacy" },
            " and ",
            { label: "Data Protection Notice", href: "/data-protection" },
            ". If a signed agreement (such as a master services agreement, statement of work, NDA or BAA) says something different, the signed agreement applies.",
          ],
        },
      ],
    },
    {
      heading: "2. Our principles",
      blocks: [
        {
          type: "bullets",
          items: [
            [
              { bold: "Integrity." },
              " We deal honestly and transparently with clients and partners, and expect the same in return.",
            ],
            [
              { bold: "Confidentiality." },
              " Business and personal information shared with us stays within the people who need it for the work.",
            ],
            [
              { bold: "Quality." },
              " We commit only to work we and our partners can deliver to the agreed standard and timeline.",
            ],
            [
              { bold: "Compliance." },
              " All work follows the laws of the countries involved, including US, Indian and client-country law.",
            ],
            [
              { bold: "Fair dealing." },
              " Introductions are respected, and no party goes around another to take an opportunity.",
            ],
          ],
        },
      ],
    },
    {
      heading: "3. How an engagement works",
      blocks: [
        {
          type: "ordered",
          items: [
            [
              { bold: "Enquiry and scoping." },
              " The client shares its requirement through our Website or directly with our team. We clarify scope, volumes, timelines, quality targets and compliance needs.",
            ],
            [
              { bold: "NDA." },
              " Before detailed or confidential information is shared, the parties sign a non-disclosure agreement.",
            ],
            [
              { bold: "Partner matching." },
              " We shortlist approved delivery partners whose capability, capacity and certifications fit the requirement. Partner details are shared with the client only with the partner’s agreement, and client details are shared with partners only as needed to evaluate the work.",
            ],
            [
              { bold: "Proposal and contract." },
              " Commercials, service levels, data protection terms and responsibilities are agreed in a signed agreement. Where the work involves protected health information (PHI), a HIPAA Business Associate Agreement (BAA) and subcontractor agreements are signed before any PHI is shared.",
            ],
            [
              { bold: "Pilot or transition." },
              " Where agreed, a pilot batch or knowledge-transfer phase confirms quality and process before full volumes start.",
            ],
            [
              { bold: "Delivery and governance." },
              " Work runs under the agreed reporting, quality checks and review meetings.",
            ],
            [
              { bold: "Closure." },
              " At the end of the engagement, client data is returned or securely deleted as the contract requires, and access is removed.",
            ],
          ],
        },
      ],
    },
    {
      heading: "4. Expectations of clients",
      blocks: [
        {
          type: "paragraph",
          runs: ["Clients are expected to:"],
        },
        {
          type: "bullets",
          items: [
            [
              "give accurate, complete requirements and tell us promptly about changes in scope, volume or priorities;",
            ],
            [
              "provide timely access to the guidelines, tools, training material and contacts the work needs;",
            ],
            [
              "share personal or health data only through the secure channels agreed in the contract, never through Website forms or ordinary email;",
            ],
            [
              "give clear, timely feedback on quality and raise concerns through the agreed escalation path;",
            ],
            ["pay invoices on the agreed terms;"],
            [
              "respect the non-circumvention commitment for partners we introduce (see Section 8).",
            ],
          ],
        },
      ],
    },
    {
      heading: "5. Expectations of delivery partners",
      blocks: [
        {
          type: "paragraph",
          runs: ["Delivery partners are expected to:"],
        },
        {
          type: "bullets",
          items: [
            [
              { bold: "Be what they say they are." },
              " Keep company details, certifications, team size and infrastructure information accurate and up to date, and allow reasonable due diligence and audits.",
            ],
            [
              { bold: "Staff the work properly." },
              " Use trained, qualified people (for example, certified coders for medical coding work), with background checks where the client or law requires.",
            ],
            [
              { bold: "Meet agreed standards." },
              " Deliver to the agreed accuracy, turnaround time and productivity levels, with internal quality checks before delivery.",
            ],
            [
              { bold: "Not subcontract without approval." },
              " Do not pass any part of the work to another organization or freelancer without our prior written consent.",
            ],
            [
              { bold: "Protect data." },
              " Follow the data protection standards in Section 6 and any stricter client requirements.",
            ],
            [
              { bold: "Report problems early." },
              " Tell us promptly about capacity issues, quality risks, attrition or anything that may affect delivery.",
            ],
            [
              { bold: "Communicate through the agreed channel." },
              " Client communication goes through Coral Swift or the channel set in the agreement, unless we agree otherwise.",
            ],
          ],
        },
      ],
    },
    {
      heading: "6. Data protection and security standards",
      blocks: [
        {
          type: "paragraph",
          runs: ["Every party handling client data must, at a minimum:"],
        },
        {
          type: "bullets",
          items: [
            [
              "process client data only for the agreed project and only on the client’s documented instructions;",
            ],
            [
              "limit access to named, trained staff on a need-to-know basis, and remove access promptly when someone leaves the project;",
            ],
            [
              "work only on secured systems: access control, unique logins, up-to-date antivirus, encrypted storage and transfer, and no personal devices, USB drives or personal email for client data;",
            ],
            [
              "keep client data within the locations and systems approved in the contract;",
            ],
            [
              "for PHI, follow HIPAA requirements, including the minimum-necessary rule, and the terms of the BAA;",
            ],
            [
              "for Indian personal data, follow the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025;",
            ],
            [
              "for personal data from the EEA or UK, follow the GDPR safeguards in the contract (such as Standard Contractual Clauses);",
            ],
            [
              "have staff sign confidentiality undertakings and complete data protection and security training;",
            ],
            [
              {
                bold: "report any actual or suspected data breach or security incident to Coral Swift within 24 hours",
              },
              " of discovering it, and cooperate fully in the response;",
            ],
            [
              "return or securely delete client data at the end of the engagement, and confirm this in writing when asked.",
            ],
          ],
        },
      ],
    },
    {
      heading: "7. Confidentiality",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "All non-public information exchanged in an engagement, including client requirements, pricing, processes, partner details and personal data, is confidential. It may be used only for the engagement and shared only with people who need it and are bound by similar duties. These duties continue after the engagement ends, for the period set in the NDA or agreement.",
          ],
        },
      ],
    },
    {
      heading: "8. Non-circumvention and non-solicitation",
      blocks: [
        {
          type: "bullets",
          items: [
            [
              { bold: "Non-circumvention." },
              " For 12 months after we introduce a client, delivery partner or other partner, the introduced parties will not deal directly with each other about the introduced opportunity, or any follow-on work arising from it, without Coral Swift, unless we agree in writing.",
            ],
            [
              { bold: "Non-solicitation." },
              " During an engagement and for 12 months after it, parties will not actively solicit each other’s staff who worked on the engagement, unless agreed in writing. General job advertisements are not solicitation.",
            ],
          ],
        },
        {
          type: "paragraph",
          runs: [
            "These commitments apply to the extent permitted by applicable law, and a signed agreement may set different terms.",
          ],
        },
      ],
    },
    {
      heading: "9. Ethics and legal compliance",
      blocks: [
        {
          type: "paragraph",
          runs: ["All parties must:"],
        },
        {
          type: "bullets",
          items: [
            [
              "comply with anti-bribery and anti-corruption laws, including the US Foreign Corrupt Practices Act and India’s Prevention of Corruption Act, and never offer or accept bribes, kickbacks or improper gifts;",
            ],
            [
              "comply with US sanctions and export control laws, and confirm they are not on any restricted-party list;",
            ],
            [
              "follow applicable labor laws, pay staff fairly and on time, and not use child or forced labor;",
            ],
            ["avoid conflicts of interest, and disclose any that arise;"],
            [
              "keep accurate books and records for the work, and issue proper tax invoices (including GST where applicable).",
            ],
          ],
        },
      ],
    },
    {
      heading: "10. Intellectual property",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "Unless the signed agreement says otherwise, work product created for a client belongs to the client once paid for, and each party keeps ownership of its own pre-existing tools, methods and materials. No party may use another’s name, logo or the details of a project in marketing or case studies without written permission.",
          ],
        },
      ],
    },
    {
      heading: "11. Communication and escalation",
      blocks: [
        {
          type: "bullets",
          items: [
            [
              "Each engagement has a named Coral Swift coordinator and, where agreed, regular review meetings and reports.",
            ],
            ["Day-to-day issues go first to the coordinator."],
            [
              "If an issue is not resolved within 5 business days, it can be escalated to Coral Swift management at ",
              EMAIL_RUN,
              " with the subject line “Escalation”.",
            ],
            [
              "Urgent security or data issues should be reported immediately, without waiting for the normal path.",
            ],
          ],
        },
      ],
    },
    {
      heading: "12. Performance review, suspension and exit",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "We review partner performance regularly against agreed quality, timeliness and compliance standards. If a partner falls short, we will raise it and agree a corrective plan. We may suspend or remove a partner from our ecosystem, or end an engagement, for serious or repeated breaches of these Guidelines, especially breaches of confidentiality, data protection, ethics or legal requirements. On exit, all client data must be returned or securely deleted, and open obligations completed as agreed.",
          ],
        },
      ],
    },
    {
      heading: "13. Changes and contact",
      blocks: [
        {
          type: "paragraph",
          runs: [
            "We may update these Guidelines from time to time and will change the “Last updated” date above. For material changes, we will notify active clients and partners before they take effect.",
          ],
        },
        {
          type: "bullets",
          items: [
            [{ bold: "Email:" }, " ", EMAIL_RUN],
            [
              { bold: "US registered office:" },
              " CoralSwift Technologies LLC, 30 N Gould St #62633, Sheridan, Wyoming 82801, USA",
            ],
            [
              { bold: "India office:" },
              " JQ Chambers, Dr No. 3-50/5, Plot No. 5, Serilingampalle (M), Gachibowli, Hyderabad, Telangana 500032, India",
            ],
          ],
        },
      ],
    },
  ] satisfies LegalRichSection[],
};
