import { ArrowUpRight } from "lucide-react";

export type CollaboratorItem = {
  name: string;
  specialization: string;
  href: string;
};

export const COLLABORATORS: readonly CollaboratorItem[] = [
  {
    name: "Yondu Inc.",
    specialization: "Enterprise IT Solutions",
    href: "https://www.yondu.com/",
  },
  {
    name: "Pointwest Technologies Corporation",
    specialization: "IT, Healthcare and BPM",
    href: "https://pointwest.com/",
  },
  {
    name: "Exist Software Labs Inc.",
    specialization: "Enterprise Software Development",
    href: "https://exist.com/",
  },
  {
    name: "Stratpoint Technologies Inc.",
    specialization: "Digital Transformation",
    href: "https://stratpoint.com/",
  },
  {
    name: "Infinit-O",
    specialization: "Healthcare and Financial Outsourcing",
    href: "https://infinit-o.com/",
  },
  {
    name: "Advanced World Systems Inc.",
    specialization: "International IT Outsourcing",
    href: "https://www.awsys-i.com/en/company.php",
  },
  {
    name: "ePLDT Inc.",
    specialization: "Enterprise Technology Infrastructure",
    href: "https://www.epldt.com/",
  },
] as const;

export function OurCollaboratorsSection() {
  return (
    <section
      id="collaborators"
      aria-labelledby="our-collaborators-heading"
      className="scroll-mt-24 bg-white py-12 sm:py-16 lg:py-20 text-navy"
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
                className="group flex min-h-[124px] w-full flex-col justify-between rounded-xl border border-navy/12 bg-[#FAFBFD] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/35 hover:bg-white hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-heading text-[15px] font-bold leading-snug text-navy transition-colors group-hover:text-[#D8561A] sm:text-base">
                    {company.name}
                  </h3>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-navy/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D8561A]"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-navy2/80 sm:text-[13px]">
                  {company.specialization}
                </p>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
