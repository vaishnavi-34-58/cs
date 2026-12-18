import Image from "next/image";

export type HomeCollaborator = {
  name: string;
  href: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export const HOME_COLLABORATORS: readonly HomeCollaborator[] = [
  {
    name: "Yondu Inc.",
    href: "https://www.yondu.com/",
    logo: {
      src: "/images/collaborators/yondu.png",
      alt: "Yondu Inc.",
      width: 1920,
      height: 563,
    },
  },
  {
    name: "Pointwest Technologies Corporation",
    href: "https://pointwest.com/",
    logo: {
      src: "/images/collaborators/pointwest.png",
      alt: "Pointwest Technologies Corporation",
      width: 2226,
      height: 740,
    },
  },
  {
    name: "Exist Software Labs Inc.",
    href: "https://exist.com/",
    logo: {
      src: "/images/collaborators/exist.webp",
      alt: "Exist Software Labs Inc.",
      width: 803,
      height: 257,
    },
  },
  {
    name: "Stratpoint Technologies Inc.",
    href: "https://stratpoint.com/",
    logo: {
      src: "/images/collaborators/stratpoint.png",
      alt: "Stratpoint Technologies Inc.",
      width: 1024,
      height: 281,
    },
  },
  {
    name: "Infinit-O",
    href: "https://infinit-o.com/",
    logo: {
      src: "/images/collaborators/infinit-o.png",
      alt: "Infinit-O",
      width: 300,
      height: 124,
    },
  },
  {
    name: "Advanced World Systems Inc.",
    href: "https://www.awsys-i.com/en/company.php",
    logo: {
      src: "/images/collaborators/awsys.png",
      alt: "Advanced World Systems Inc.",
      width: 128,
      height: 83,
    },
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
      className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12 lg:gap-16 lg:pr-16"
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
            className="inline-flex h-14 items-center justify-center rounded-md px-3 py-2 opacity-90 transition-all duration-200 hover:-translate-y-0.5 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            {company.logo ? (
              <Image
                src={company.logo.src}
                alt={duplicate ? "" : company.logo.alt}
                width={company.logo.width}
                height={company.logo.height}
                loading="eager"
                className="h-8 w-auto max-w-[175px] object-contain sm:h-9 sm:max-w-[200px] lg:h-10 lg:max-w-[215px]"
              />
            ) : (
              <span className="whitespace-nowrap font-heading text-lg font-bold tracking-tight text-navy sm:text-xl">
                {company.name}
              </span>
            )}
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
