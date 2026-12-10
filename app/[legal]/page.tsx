import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import FormFlow from "@/components/FormFlow";
import { Cta, Note, PageHero, Section } from "@/components/ui";
import { buildCmsLegalDoc, getPublishedCmsItem } from "@/lib/cms";
import { IMAGES } from "@/lib/images";
import { LEGAL_DOCS, type LegalSlug } from "@/lib/content";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import type { Step } from "@/lib/forms";

export const dynamicParams = false;
export const revalidate = 60;

export function generateStaticParams() {
  return [
    ...Object.keys(LEGAL_DOCS).map((legal) => ({ legal })),
    { legal: "partner-guidelines" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: { legal: string };
}): Promise<Metadata> {
  const staticDoc = LEGAL_DOCS[params.legal as LegalSlug];
  const cmsPage = await getPublishedCmsItem(params.legal, "page");
  const doc = cmsPage ? buildCmsLegalDoc(cmsPage, staticDoc) : staticDoc;
  if (!doc) return { title: "Document Not Found" };

  return {
    title: cmsPage?.seo_title?.trim() || doc.title,
    description: cmsPage?.seo_description?.trim() || doc.lead,
    openGraph: {
      title: cmsPage?.og_title?.trim() || `${doc.title} | Coral Swift`,
      description: cmsPage?.og_description?.trim() || doc.summary,
      type: "article",
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

const privacyRequestSteps: Step[] = [
  {
    title: "Data Subject Request",
    fields: [
      {
        name: "email",
        label: "Contact email",
        type: "email",
        required: true,
        allowFreeEmail: true,
        maxLength: 254,
        span: 1,
        placeholder: "you@example.com",
        help: "Email address associated with prior enquiries; verification is sent to this address.",
      },
      {
        name: "kind",
        label: "Request type",
        type: "select",
        required: true,
        span: 1,
        options: [
          { value: "access", label: "Access submitted records" },
          { value: "correction", label: "Request record correction" },
          { value: "deletion", label: "Request record deletion" },
        ],
      },
      {
        name: "details",
        label: "Additional request details",
        type: "textarea",
        maxLength: 4000,
        span: 2,
        help: "Include reference numbers or context if available. Do not enter financial, health, or government identification numbers.",
      },
    ],
  },
];

export default async function LegalDocumentPage({
  params,
}: {
  params: { legal: string };
}) {
  if (params.legal === "partner-guidelines") {
    redirect("/collaboration-guidelines");
  }
  const staticDoc = LEGAL_DOCS[params.legal as LegalSlug];
  const cmsPage = await getPublishedCmsItem(params.legal, "page");
  const doc = cmsPage ? buildCmsLegalDoc(cmsPage, staticDoc) : staticDoc;
  if (!doc) notFound();

  const allDocs = Object.entries(LEGAL_DOCS) as [LegalSlug, typeof doc][];
  const isCookiePage = params.legal === "cookies";

  return (
    <>
      {!isCookiePage && (
        <PageHero
          tone="soft"
          title={doc.title}
          lead={doc.lead}
          imageHeight="compact"
          image={{
            ...IMAGES.governance,
            caption:
              doc.heroCaption ??
              "Interim governance notice pending formal legal and business-owner sign-off.",
          }}
        />
      )}

      <Section>
        {isCookiePage && (
          <div className="mb-10 border-b border-line pb-8">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {doc.title}
            </h1>
            {doc.lastUpdated && (
              <p className="mt-2 text-sm font-medium text-muted">
                Last updated: {doc.lastUpdated}
              </p>
            )}
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy2">
              {doc.summary}
            </p>
          </div>
        )}

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:col-span-8">
            {!isCookiePage && (
              <div className="border-t-2 border-navy pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-heading text-xl font-semibold text-navy">
                    {doc.overviewHeading ?? "Interim operating posture"}
                  </h2>
                  {doc.lastUpdated && (
                    <p className="text-xs font-medium text-muted">
                      Last updated: {doc.lastUpdated}
                    </p>
                  )}
                </div>
                <p className="mt-3 text-base leading-relaxed text-navy2">
                  {doc.summary}
                </p>

                {doc.points.length > 0 && (
                  <ul className="mt-6 divide-y divide-line border-t border-line">
                    {doc.points.map((point) => (
                      <li
                        key={point}
                        className="py-3 text-sm leading-relaxed text-navy2"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {doc.sections && doc.sections.length > 0 && (
              <div className={isCookiePage ? "space-y-6" : "space-y-6"}>
                {doc.sections.map((section, idx) => (
                  <section
                    key={section.heading}
                    className={
                      isCookiePage && idx === 0
                        ? "pt-0"
                        : "border-t border-line pt-6"
                    }
                  >
                    <h2 className="font-heading text-lg font-semibold text-navy">
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-3 text-sm leading-relaxed text-navy2 sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-3 space-y-2">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-navy2"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coralInk"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.links && section.links.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-4">
                        {section.links.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-semibold text-magenta underline underline-offset-4 hover:text-navy"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
              </div>
            )}

            {!doc.isFinalized && doc.pendingItems.length > 0 && (
              <div className="border-l-2 border-orange bg-warm px-6 py-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-coralInk">
                  Scheduled sign-off
                </p>
                <h2 className="mt-1.5 font-heading text-lg font-semibold text-navy">
                  Pending business and legal confirmation
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {doc.pendingItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-navy2"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coralInk"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!isCookiePage && (
              <Note title={doc.noteTitle ?? "Publication control"}>
                {doc.noteBody ??
                  "This document acts as an honest pre-launch notice. Final approved legal terms, jurisdictional disclosures, and retention schedules will replace this notice upon formal sign-off."}
              </Note>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border-t border-navy/20 pt-6">
              <h2 className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-magenta">
                Governance documents
              </h2>
              <ul className="mt-4 divide-y divide-line border-t border-line">
                {allDocs.map(([slug, item]) => {
                  const active = slug === params.legal;
                  return (
                    <li key={slug}>
                      <Link
                        href={`/${slug}`}
                        aria-current={active ? "page" : undefined}
                        className={`block px-3 py-2.5 text-sm font-medium ${active
                          ? "bg-navy font-semibold text-white"
                          : "text-navy2 hover:bg-white hover:text-navy"
                          }`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-6 border-t border-line pt-5">
                <Cta href="/contact" variant="line" className="w-full">
                  Ask a governance question
                </Cta>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {params.legal === "privacy" && (
        <Section
          id="privacy-request"
          tone="warm"
          title="Submit a privacy request"
          intro="Request access, correction, or deletion of business contact details previously submitted to Coral Swift. Verification is confirmed via the supplied email address."
        >
          <div className="max-w-3xl space-y-4">
            <FormFlow
              formType="privacy-request"
              submitPath="/api/v1/privacy/requests"
              steps={privacyRequestSteps}
              headerEyebrow="Data subject request"
              headerTitle="Privacy rights request"
              headerDescription="Personal or corporate email addresses are accepted to verify ownership of previously submitted enquiry records."
              submitLabel="Submit privacy request"
            />
            <p className="text-xs leading-relaxed text-navy2">
              Already received a verification token by email?{" "}
              <Link
                href="/privacy/verify"
                className="font-semibold text-magenta underline"
              >
                Confirm your privacy request token
              </Link>
              .
            </p>
          </div>
        </Section>
      )}
    </>
  );
}
