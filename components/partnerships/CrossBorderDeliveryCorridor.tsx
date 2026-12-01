import Link from "next/link";
import { ArrowRight, Building2, Globe, ShieldCheck, type LucideIcon } from "lucide-react";

type CorridorCard = {
  id: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  icon: LucideIcon;
};

const CORRIDOR_CARDS: readonly CorridorCard[] = [
  {
    id: "international-demand",
    title: "International Demand",
    description:
      "International client projects and business needs across the US, UK and Europe.",
    href: "/partnerships",
    ctaLabel: "Review our partnership standards",
    icon: Globe,
  },
  {
    id: "india-delivery-ecosystem",
    title: "India Delivery Ecosystem",
    description:
      "Hyderabad brings together software development and business operations teams.",
    href: "/partnerships/apply",
    ctaLabel: "Apply as a partner",
    icon: Building2,
  },
  {
    id: "entity-reference-disclosures",
    title: "Entity & Reference Disclosures",
    description:
      "Company details and partner information are shared through official business documents when required.",
    href: "/contact",
    ctaLabel: "Contact our team",
    icon: ShieldCheck,
  },
];

export function CrossBorderDeliveryCorridor() {
  return (
    <section
      id="corridor"
      aria-label="Cross-border delivery corridor"
      className="border-t border-navy/10 py-14 sm:py-16 lg:py-20 text-navy"
    >
      <div className="shell max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy">
            Cross-border delivery corridor
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-navy2/85">
            Coral Swift connects international client projects with experienced
            delivery teams in India.
          </p>
        </div>

        {/* Clean, balanced three-card row */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6 items-stretch">
          {CORRIDOR_CARDS.map((card) => {
            const IconComponent = card.icon;

            return (
              <article
                key={card.id}
                data-corridor-card={card.id}
                className="group flex h-full flex-col justify-between rounded-xl border border-navy/12 bg-white p-6 sm:p-7 transition-colors duration-200 hover:border-navy/30"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy/10 bg-[#FAF7F2] text-orange">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold leading-snug tracking-tight text-navy sm:text-[21px]">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-navy2/85">
                    {card.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-navy/10 pt-4">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy transition-colors hover:text-magenta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 text-orange transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Modernized Primary & Secondary CTA Buttons */}
        <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <Link
            href="/contact"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-navy/20 bg-white px-7 py-2.5 text-sm font-semibold text-navy transition-colors duration-200 hover:border-navy hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            Contact our team
          </Link>
          <Link
            href="/partnerships/apply"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-navy px-7 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-magenta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <span>Apply as a partner</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CrossBorderDeliveryCorridor;
