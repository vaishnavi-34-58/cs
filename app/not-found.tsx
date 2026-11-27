import Link from "next/link";
import { Cta, Eyebrow } from "@/components/ui";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  const quickLinks = [
    { href: "/services", label: "Explore IT & Non-IT Solutions" },
    { href: "/partnerships", label: "Partnership Ecosystem & Pathways" },
    { href: "/project-opportunities", label: "Project Opportunities" },
    { href: "/contact", label: "Contact Coral Swift" },
  ];

  return (
    <section className="bg-soft py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="rounded-md border border-line bg-white p-8 sm:p-12">
          <Eyebrow>404 · Page Not Found</Eyebrow>
          <h1 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            The page you requested could not be found
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-navy2">
            The link may have moved, been renamed, or entered incorrectly. Use
            one of the verified navigation paths below to continue exploring
            Coral Swift.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Cta href="/" arrow>
              Go to homepage
            </Cta>
            <Cta href="/services" variant="line">
              View solutions
            </Cta>
          </div>

          <div className="mt-10 border-t border-line pt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Key Destinations
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between rounded-md border border-line px-3.5 py-2.5 text-sm font-medium text-navy hover:border-navy/40 hover:bg-soft"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-magenta" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
