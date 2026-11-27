import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { CapabilityAccordion } from "@/components/services/AccentureEditorialGrid";
import { DocumentProcessingTwoColumnCards } from "@/components/services/DocumentProcessingTwoColumnCards";
import { Cta } from "@/components/ui";
import {
  SERVICES,
  getServiceBySlug,
  getServiceImage,
} from "@/lib/services-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | ${service.categoryLabel}`,
    description: service.shortSummary,
    openGraph: {
      title: `${service.title} | Coral Swift`,
      description: service.heroLead,
      type: "article",
    },
  };
}

const SERVICE_TO_PROJECT_CATEGORY: Record<string, string> = {
  "erp-solutions": "erp_implementation",
  "web-applications-and-business-portals": "web_app_development",
  "custom-software-development": "custom_software",
  "cloud-and-infrastructure": "cloud_infrastructure",
  "software-testing-and-maintenance": "testing_maintenance",
  "digital-transformation": "custom_software",
  "medical-coding-and-billing": "medical_coding_billing",
  "healthcare-support": "healthcare_support",
  "data-entry-and-document-processing": "document_processing",
  "banking-kyc-operations": "banking_kyc",
  "mortgage-operations": "mortgage_processing",
  "mutual-fund-operations": "mutual_fund_operations",
  "back-office-support": "back_office",
};

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const isIt = service.category === "it";
  const isDocumentProcessingCategory =
    service.slug === "data-entry-and-document-processing" ||
    service.slug === "back-office-support";

  const categoryKey = SERVICE_TO_PROJECT_CATEGORY[service.slug];
  const enquiryHref = categoryKey
    ? `/project-opportunities?category=${encodeURIComponent(categoryKey)}`
    : "/project-opportunities";

  const heroImage = getServiceImage(service.slug);

  return (
    <>
      {/* Domain-Differentiated Accenture-Inspired Split Hero */}
      <section
        className={`relative overflow-hidden text-white ${
          isIt ? "bg-[#061028]" : "bg-[#121636]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl ${
            isIt ? "bg-orange/10" : "bg-magenta/15"
          }`}
        />

        <div className="shell relative z-10 min-h-[500px] lg:min-h-[540px] xl:min-h-[560px] flex items-center py-16 sm:py-20 lg:py-24 xl:py-28">
          <div className="grid w-full gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                {service.categoryLabel}
              </p>
              <h1 className="mt-3 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight !text-white sm:text-4xl lg:text-[46px]">
                {service.title}
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/80 sm:text-lg">
                {service.heroLead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Cta href={enquiryHref} variant="light" arrow>
                  Discuss this requirement
                </Cta>
                <Cta href="/partnerships/apply" variant="light-line">
                  Deliver as a partner
                </Cta>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[380px] xl:h-[420px] w-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/15 bg-navy shadow-2xl">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#061028]/50 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Domain-Tailored Overview + Use Cases */}
      <section id="overview" className="scroll-mt-32 bg-white">
        <div className="shell py-10 sm:py-12 lg:py-14">
          {isIt ? (
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-magenta">
                  Engineering Governance
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
                  How {service.title} engagements are structured
                </h2>
                <div className="mt-6 space-y-5">
                  {service.overview.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-[1.85] text-navy2"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      Delivery model
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-navy">
                      Qualified partner coordination
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      Capability coverage
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-navy">
                      {service.capabilities.length} assessed functional areas
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border border-line bg-soft p-7 sm:p-9 lg:col-span-6">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-magenta">
                  Typical business use cases
                </p>
                <ul className="mt-5 divide-y divide-navy/10 border-t border-navy/15">
                  {service.useCases.map((useCase) => (
                    <li
                      key={useCase}
                      className="py-4 text-[14.5px] leading-relaxed text-navy2"
                    >
                      {useCase}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="border border-navy/15 bg-[#0B193D] p-7 text-white sm:p-9 lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  Operational Scope Streams
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold !text-white">
                  Authorized client workflows
                </h3>
                <ul className="mt-6 divide-y divide-white/15 border-t border-white/15">
                  {service.useCases.map((useCase) => (
                    <li
                      key={useCase}
                      className="flex items-start gap-3 py-4 text-[14.5px] leading-relaxed text-white/90"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-orange"
                        aria-hidden="true"
                      />
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-magenta">
                  Process &amp; Quality Discipline
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
                  How {service.title} engagements are structured
                </h2>
                <div className="mt-6 space-y-5">
                  {service.overview.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-[1.85] text-navy2"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-8 border-l-4 border-l-magenta bg-warm p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-navy">
                    Client-Authorized Control Environment
                  </p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-navy2">
                    {service.disclaimer}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Assessed Capabilities Section */}
      <section id="capabilities" className="scroll-mt-32 bg-soft">
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-magenta">
              Capability Assessment Matrix
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
              Core delivery capabilities
            </h2>
          </div>

          <CapabilityAccordion
            capabilities={service.capabilities}
            useCases={service.useCases}
          />
        </div>
      </section>

      {/* Relevant Solution Detail: Document processing & corporate back-office two-column pastel cards */}
      {isDocumentProcessingCategory && (
        <section
          id="document-processing-back-office"
          className="border-t border-navy/10 bg-white py-14 sm:py-18"
        >
          <div className="shell">
            <DocumentProcessingTwoColumnCards />
          </div>
        </section>
      )}

      {/* Structured Engagement CTA Banner */}
      <section className="border-t border-navy/10 bg-warm py-10 sm:py-12 lg:py-14">
        <div className="shell flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              Ready to structure an engagement?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy2">
              Submit scope parameters for confidential partner matching or apply to join our delivery network.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Cta href={enquiryHref} arrow>
              Submit a requirement for {service.title}
            </Cta>
            <Cta href="/partnerships/apply" variant="line">
              Apply as a delivery partner
            </Cta>
          </div>
        </div>
      </section>
    </>
  );
}
