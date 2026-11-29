import Image from "next/image";
import Link from "next/link";
import type { ServiceDetail } from "@/lib/services-data";

interface SolutionDetailHeroProps {
  service: ServiceDetail;
  heroImage: { src: string; alt: string };
  enquiryHref: string;
}

const SERVICE_TITLE_PARTS: Record<
  string,
  { primary: string; highlight: string }
> = {
  "erp-solutions": {
    primary: "ERP",
    highlight: "Solutions",
  },
  "web-applications-and-business-portals": {
    primary: "Web Applications and",
    highlight: "Business Portals",
  },
  "custom-software-development": {
    primary: "Custom Software",
    highlight: "Development",
  },
  "cloud-and-infrastructure": {
    primary: "Cloud and",
    highlight: "Infrastructure",
  },
  "software-testing-and-maintenance": {
    primary: "Software Testing and",
    highlight: "Maintenance",
  },
  "digital-transformation": {
    primary: "Digital",
    highlight: "Transformation",
  },
  "medical-coding-and-billing": {
    primary: "Medical Coding and",
    highlight: "Billing",
  },
  "healthcare-support": {
    primary: "Healthcare",
    highlight: "Support",
  },
  "data-entry-and-document-processing": {
    primary: "Data Entry and",
    highlight: "Document Processing",
  },
  "banking-kyc-operations": {
    primary: "Banking KYC",
    highlight: "Operations",
  },
  "mortgage-operations": {
    primary: "Mortgage",
    highlight: "Operations",
  },
  "mutual-fund-operations": {
    primary: "Mutual Fund",
    highlight: "Operations",
  },
  "back-office-support": {
    primary: "Back-Office",
    highlight: "Support",
  },
};

export function SolutionDetailHero({
  service,
  heroImage,
  enquiryHref,
}: SolutionDetailHeroProps) {
  const titleParts =
    SERVICE_TITLE_PARTS[service.slug] ??
    (() => {
      const words = service.title.split(" ");
      if (words.length <= 1) return { primary: service.title, highlight: "" };
      const last = words.pop()!;
      return { primary: words.join(" "), highlight: last };
    })();

  return (
    <section
      aria-label={`${service.title} hero`}
      className="relative isolate overflow-hidden bg-[#090C28] text-white"
      style={{
        background:
          "linear-gradient(135deg, #06081E 0%, #0A0D2E 50%, #150F36 100%)",
      }}
    >
      {/* Subtle radial atmosphere glows */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 -top-28 h-[520px] w-[520px] rounded-full bg-[#181148]/50 blur-3xl z-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 -bottom-28 h-[480px] w-[480px] rounded-full bg-[#200F3A]/40 blur-3xl z-0"
      />

      {/* Decorative Dot Matrix on Far Left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 sm:left-10 lg:left-14 top-1/2 -translate-y-1/2 hidden lg:grid grid-cols-4 gap-2.5 opacity-20 select-none z-0"
      >
        {Array.from({ length: 32 }).map((_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-white" />
        ))}
      </div>

      {/* Decorative Dot Matrix on Far Right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 sm:right-10 top-1/2 -translate-y-1/2 hidden xl:grid grid-cols-4 gap-2.5 opacity-20 select-none z-0"
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-white" />
        ))}
      </div>

      <div className="shell relative z-10 w-full pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Left Column: Solution Title, Category, Description, and CTA */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center">
            {/* Category Eyebrow */}
            <p className="font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              {service.categoryLabel}
            </p>

            {/* Main Heading: Large, Bold, Uppercase with Orange Keyword Highlighting */}
            <h1 className="mt-4 font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] text-3xl sm:text-4xl lg:text-[42px] xl:text-[48px] font-black uppercase leading-[1.18] tracking-tight text-white">
              <span className="text-white">{titleParts.primary} </span>
              {titleParts.highlight && (
                <>
                  <br className="hidden sm:inline" />
                  <span className="text-orange">{titleParts.highlight}</span>
                </>
              )}
            </h1>

            {/* Solution-specific concise description */}
            <p className="mt-5 max-w-xl font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] text-base sm:text-lg leading-relaxed text-white/80">
              {service.heroLead}
            </p>

            {/* Clean White CTA Button inspired by reference */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={enquiryHref}
                className="inline-flex items-center justify-center rounded-md bg-white px-8 py-3.5 font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] text-xs sm:text-sm font-bold uppercase tracking-wider text-[#090C28] shadow-lg transition-all duration-200 hover:bg-orange hover:text-white hover:shadow-orange/20 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-[#090C28]"
              >
                Discuss This Service
              </Link>
            </div>
          </div>

          {/* Right Column: Large Circular/Organically Cropped Image with Geometric Elements */}
          <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center lg:justify-end">
            <div className="relative flex items-center justify-center">
              {/* Geometric Element 1: Diagonal Striped Pattern Disc behind top-left */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 -left-8 sm:-top-12 sm:-left-12 h-44 w-44 sm:h-56 sm:w-56 text-white/15 z-0"
                viewBox="0 0 200 200"
                fill="none"
              >
                <defs>
                  <pattern
                    id={`hero-stripes-${service.slug}`}
                    width="12"
                    height="12"
                    patternTransform="rotate(45 0 0)"
                    patternUnits="userSpaceOnUse"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="12"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    />
                  </pattern>
                </defs>
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  fill={`url(#hero-stripes-${service.slug})`}
                />
              </svg>

              {/* Geometric Element 2: Small Solid Warm Golden/Yellow Circle at Top */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 sm:-top-5 right-1/3 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#F6C343] shadow-md z-0"
              />

              {/* Geometric Element 3: Floating Soft White Circle on Right */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-12 -right-4 sm:-right-6 h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-white/70 shadow-sm z-0"
              />

              {/* Geometric Element 4: Muted Caramel/Tan Disc at Bottom Left */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 sm:-bottom-5 left-12 sm:left-20 h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-[#B2825B]/40 blur-[0.5px] z-0"
              />

              {/* Geometric Element 5: Small Decorative Dots Cluster near Image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 bottom-1/4 hidden sm:grid grid-cols-3 gap-2 opacity-30 select-none z-0"
              >
                {Array.from({ length: 9 }).map((_, i) => (
                  <span key={i} className="h-1 w-1 rounded-full bg-white" />
                ))}
              </div>

              {/* Main Circular Cropped Visual */}
              <div className="relative z-10 aspect-square w-[290px] sm:w-[380px] lg:w-[440px] xl:w-[490px] overflow-hidden rounded-full border-4 border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] bg-[#0C1033]">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 290px, (max-width: 1024px) 380px, 490px"
                  className="object-cover"
                />
                {/* Subtle scrim overlay to ensure depth */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
