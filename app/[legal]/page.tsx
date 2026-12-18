import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import FormFlow from "@/components/FormFlow";
import { Cta, Note, PageHero, Section } from "@/components/ui";
import { buildCmsLegalDoc, getPublishedCmsItem } from "@/lib/cms";
import { IMAGES } from "@/lib/images";
import { LEGAL_DOCS, type LegalSlug } from "@/lib/content";
import type { LegalBlock, LegalTextRun } from "@/lib/legal-documents";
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

function renderRuns(runs: LegalTextRun[]) {
  return runs.map((run, idx) => {
    if (typeof run === "string") {
      return <span key={idx}>{run}</span>;
    }
    if ("href" in run) {
      const linkClass = `underline underline-offset-2 transition-colors hover:text-[#C24018] ${run.bold ? "font-semibold text-navy" : "font-medium text-navy"
        }`;
      if (run.external || run.href.startsWith("mailto:")) {
        return (
          <a
            key={idx}
            href={run.href}
            {...(run.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className={linkClass}
          >
            {run.label}
          </a>
        );
      }
      return (
        <Link key={idx} href={run.href} className={linkClass}>
          {run.label}
        </Link>
      );
    }
    return (
      <strong key={idx} className="font-semibold text-navy">
        {run.bold}
      </strong>
    );
  });
}

function renderRichBlock(block: LegalBlock, idx: number) {
  switch (block.type) {
    case "subheading":
      return (
        <h3
          key={idx}
          className="mt-5 font-heading text-base font-semibold text-navy"
        >
          {block.text}
        </h3>
      );
    case "paragraph":
      return (
        <p
          key={idx}
          className="mt-3 text-sm leading-relaxed text-navy2 sm:text-base"
        >
          {renderRuns(block.runs)}
        </p>
      );
    case "bullets":
      return (
        <ul key={idx} className="mt-3 space-y-2.5">
          {block.items.map((item, itemIdx) => (
            <li
              key={itemIdx}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-navy2 sm:text-base"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coralInk"
              />
              <span>{renderRuns(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "ordered":
      return (
        <ol key={idx} className="mt-3 space-y-3">
          {block.items.map((item, itemIdx) => (
            <li
              key={itemIdx}
              className="flex items-start gap-3 text-sm leading-relaxed text-navy2 sm:text-base"
            >
              <span className="mt-0.5 inline-flex h-5 min-w-[20px] shrink-0 items-center justify-center rounded-full bg-soft px-1.5 text-xs font-bold tabular-nums text-navy">
                {itemIdx + 1}.
              </span>
              <span>{renderRuns(item)}</span>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div
          key={idx}
          className="mt-4 overflow-x-auto rounded-lg border border-line bg-white"
        >
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            {block.caption && (
              <caption className="sr-only">{block.caption}</caption>
            )}
            <thead>
              <tr className="border-b border-line bg-soft">
                {block.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-navy"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="align-top">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 leading-relaxed ${cIdx === 0
                        ? "font-medium text-navy sm:w-[30%]"
                        : "text-navy2"
                        }`}
                    >
                      {renderRuns(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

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
  const isFinalized = Boolean(doc.isFinalized);
  const hasRichSections = Boolean(
    !cmsPage && doc.richSections && doc.richSections.length > 0
  );

  return (
    <>
      {!isFinalized && (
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
        {isFinalized && (
          <div className="mb-10 border-b border-line pb-8">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {doc.title}
            </h1>
            {doc.lastUpdated && (
              <p className="mt-2 text-sm font-medium text-muted">
                Last updated: {doc.lastUpdated}
              </p>
            )}
            {doc.introRuns ? (
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-navy2">
                {renderRuns(doc.introRuns)}
              </p>
            ) : params.legal === "cookies" ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy2">
                {doc.summary}
              </p>
            ) : null}
          </div>
        )}

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 space-y-8 lg:col-span-8">
            {!isFinalized && (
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

            {hasRichSections && doc.richSections && (
              <div className="space-y-6">
                {doc.richSections.map((section, idx) => (
                  <div
                    key={section.heading}
                    className={idx === 0 ? "pt-0" : "border-t border-line pt-6"}
                  >
                    {section.partHeading && (
                      <h2 className="mb-4 font-heading text-xl font-bold text-navy sm:text-2xl">
                        {section.partHeading}
                      </h2>
                    )}
                    <section>
                      {section.headingLevel === "h3" ? (
                        <h3 className="font-heading text-lg font-semibold text-navy">
                          {section.heading}
                        </h3>
                      ) : (
                        <h2 className="font-heading text-lg font-semibold text-navy sm:text-xl">
                          {section.heading}
                        </h2>
                      )}
                      {section.blocks.map((block, bIdx) =>
                        renderRichBlock(block, bIdx)
                      )}
                    </section>
                  </div>
                ))}
              </div>
            )}

            {!hasRichSections && doc.sections && doc.sections.length > 0 && (
              <div className="space-y-6">
                {doc.sections.map((section, idx) => (
                  <section
                    key={section.heading}
                    className={
                      isFinalized && idx === 0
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

            {!isFinalized && (
              <Note title={doc.noteTitle ?? "Publication control"}>
                {doc.noteBody ??
                  "This document acts as an honest pre-launch notice. Final approved legal terms, jurisdictional disclosures, and retention schedules will replace this notice upon formal sign-off."}
              </Note>
            )}
          </div>

          <aside className="min-w-0 space-y-6 lg:col-span-4">
            <div className="border-t border-navy/20 pt-6 lg:sticky lg:top-24">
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
