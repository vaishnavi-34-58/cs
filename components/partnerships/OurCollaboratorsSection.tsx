import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export type CollaboratorItem = {
  name: string;
  specialization: string;
  href: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  wordmarkText?: string;
};

export const COLLABORATORS: readonly CollaboratorItem[] = [
  {
    name: "Yondu Inc.",
    specialization: "Enterprise IT Solutions",
    href: "https://www.yondu.com/",
    wordmarkText: "Yondu",
  },
  {
    name: "Pointwest Technologies Corporation",
    specialization: "IT, Healthcare and BPM",
    href: "https://pointwest.com/",
    logo: {
      src: "/images/collaborators/pointwest.png",
      alt: "Pointwest Technologies Corporation official logo",
      width: 2226,
      height: 740,
    },
  },
  {
    name: "Exist Software Labs Inc.",
    specialization: "Enterprise Software Development",
    href: "https://exist.com/",
    logo: {
      src: "/images/collaborators/exist.webp",
      alt: "Exist Software Labs Inc. official logo",
      width: 803,
      height: 257,
    },
  },
  {
    name: "Stratpoint Technologies Inc.",
    specialization: "Digital Transformation",
    href: "https://stratpoint.com/",
    logo: {
      src: "/images/collaborators/stratpoint.png",
      alt: "Stratpoint Technologies Inc. official logo",
      width: 1024,
      height: 281,
    },
  },
  {
    name: "Infinit-O",
    specialization: "Healthcare and Financial Outsourcing",
    href: "https://infinit-o.com/",
    logo: {
      src: "/images/collaborators/infinit-o.png",
      alt: "Infinit-O official logo",
      width: 300,
      height: 124,
    },
  },
  {
    name: "Advanced World Systems Inc.",
    specialization: "International IT Outsourcing",
    href: "https://www.awsys-i.com/en/company.php",
    logo: {
      src: "/images/collaborators/awsys.png",
      alt: "Advanced World Systems Inc. official logo",
      width: 128,
      height: 83,
    },
  },
  {
    name: "ePLDT Inc.",
    specialization: "Enterprise Technology Infrastructure",
    href: "https://www.epldt.com/",
    wordmarkText: "ePLDT",
  },
] as const;

export function OurCollaboratorsSection() {
  return (
    <section
      id="collaborators"
      aria-labelledby="our-collaborators-heading"
      className="bg-white py-12 sm:py-16 lg:py-20 text-navy"
    >
      <div className="shell">
        <div className="max-w-3xl">
          <h2
            id="our-collaborators-heading"
            className="font-heading text-section-title font-bold tracking-tight text-navy"
          >
            Our Collaborators
          </h2>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COLLABORATORS.map((company) => (
            <li key={company.name} className="flex">
              <a
                href={company.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full flex-col justify-between rounded-xl border border-navy/12 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/35 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
              >
                {/* Logo / Wordmark area */}
                <div className="flex h-16 items-center justify-center border-b border-navy/10 pb-4">
                  {company.logo ? (
                    <Image
                      src={company.logo.src}
                      alt={company.logo.alt}
                      width={company.logo.width}
                      height={company.logo.height}
                      className="max-h-11 w-auto max-w-[170px] object-contain"
                    />
                  ) : (
                    <span className="font-heading text-xl font-bold tracking-tight text-navy">
                      {company.wordmarkText ?? company.name}
                    </span>
                  )}
                </div>

                {/* Company Name & Short Specialization beneath logo */}
                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="flex items-start justify-between gap-2 font-heading text-sm font-bold leading-snug text-navy transition-colors group-hover:text-[#D8561A] sm:text-[15px]">
                      <span>{company.name}</span>
                      <ArrowUpRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-navy/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D8561A]"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-navy2/80">
                      {company.specialization}
                    </p>
                  </div>
                  <span className="sr-only"> (opens in a new tab)</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
