import { ArrowUpRight } from "lucide-react";

export type HomeCollaborator = {
  name: string;
  href: string;
};

export const HOME_COLLABORATORS: readonly HomeCollaborator[] = [
  {
    name: "Yondu Inc.",
    href: "https://www.yondu.com/",
  },
  {
    name: "Pointwest Technologies Corporation",
    href: "https://pointwest.com/",
  },
  {
    name: "Exist Software Labs Inc.",
    href: "https://exist.com/",
  },
  {
    name: "Stratpoint Technologies Inc.",
    href: "https://stratpoint.com/",
  },
  {
    name: "Infinit-O",
    href: "https://infinit-o.com/",
  },
  {
    name: "Advanced World Systems Inc.",
    href: "https://www.awsys-i.com/en/company.php",
  },
  {
    name: "ePLDT Inc.",
    href: "https://www.epldt.com/",
  },
] as const;

function CollaboratorStrip({
  duplicate = false,
}: {
  duplicate?: boolean;
}) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6 lg:gap-7 lg:pr-7"
    >
      {HOME_COLLABORATORS.map((company) => (
        <li key={company.name} className="shrink-0">
          <a
            href={company.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={duplicate ? -1 : undefined}
            aria-label={
              duplicate ? undefined : `${company.name} (opens in a new tab)`
            }
            title={company.name}
            className="group inline-flex h-12 items-center gap-2 rounded-lg border border-navy/12 bg-[#FAFBFD] px-5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8561A]/50 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <span className="whitespace-nowrap font-heading text-sm font-bold tracking-tight text-navy transition-colors group-hover:text-[#D8561A] sm:text-base">
              {company.name}
            </span>
            <ArrowUpRight
              className="h-3.5 w-3.5 shrink-0 text-navy/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D8561A]"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function HomeCollaboratorsMarquee() {
  return (
    <section
      id="our-collaborators"
      aria-labelledby="home-collaborators-heading"
      className="border-t border-line bg-white text-navy"
    >
      <div className="shell py-12 sm:py-14 lg:py-16">
        <h2
          id="home-collaborators-heading"
          className="text-balance text-section-title font-semibold text-navy"
        >
          Collaborators
        </h2>

        <div className="collaborator-marquee-group relative mt-8 overflow-hidden">
          {/* Subtle white edge gradients for smooth visual entry and exit */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-white to-transparent sm:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-white to-transparent sm:block"
          />

          {/* Touch-scrollable horizontal container with seamless infinite marquee track */}
          <div
            className="overflow-x-auto touch-pan-x pb-1 [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: "none" }}
          >
            <div className="collaborator-marquee-track animate-collaborator-marquee flex w-max items-center">
              <CollaboratorStrip />
              <CollaboratorStrip duplicate />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
