import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/images";

export function ServicesNewfrontHero() {
  return (
    <section
      aria-label="Enterprise solutions overview"
      className="relative overflow-hidden bg-[#0A0E17] text-white min-h-[580px] lg:min-h-[640px] xl:min-h-[700px] flex items-center py-14 sm:py-16 lg:py-20 xl:py-24"
    >
      {/* Subtle Curved Wireframe Pattern inspired by NEWFRONT reference */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
        viewBox="0 0 1440 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Radiating curved mathematical wireframe lines */}
        <path
          d="M 200 -50 C 450 150, 750 250, 1500 280"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
        <path
          d="M 280 -50 C 520 180, 800 320, 1500 380"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
        <path
          d="M 360 -50 C 600 220, 850 400, 1500 480"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
        <path
          d="M 440 -50 C 680 260, 900 480, 1500 580"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
        <path
          d="M 520 -50 C 760 300, 950 560, 1500 680"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
        <path
          d="M 600 -50 C 840 340, 1000 640, 1500 780"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />

        {/* Counter-curve perspective wireframe lines */}
        <path
          d="M 1200 -100 C 1000 200, 800 500, 600 900"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
        <path
          d="M 1350 -100 C 1150 220, 950 520, 750 900"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />

        {/* Subtle accent line dash inspired by the reference */}
        <path
          d="M 780 220 C 790 260, 800 300, 810 340"
          stroke="#F97316"
          strokeWidth="2"
          strokeOpacity="0.45"
          strokeDasharray="40 120"
        />
      </svg>

      <div className="shell relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left-Side Content */}
          <div className="lg:col-span-7 xl:col-span-7">
            {/* Introductory Eyebrow */}
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
              Coral Swift · Enterprise Solutions
            </p>

            {/* Oversized Elegant Serif Heading with Italic Treatment */}
            <h1 className="mt-4 font-heading font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[50px] xl:text-[56px] font-bold leading-[1.12] tracking-tight text-white max-w-xl">
              Technology that <br />
              <span className="italic font-serif font-normal text-white/95">
                enables business
              </span>{" "}
              <br />
              progress.
            </h1>

            {/* Concise Supporting Description (2-3 lines) */}
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/80 max-w-lg font-sans">
              Disciplined IT and Non-IT operational delivery connecting global
              enterprise demand with verified execution partners through structured
              service governance.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/project-opportunities"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-orange px-6 py-2.5 text-xs sm:text-sm font-semibold text-navy transition-all duration-200 hover:bg-white hover:text-navy shadow-lg"
              >
                <span>Submit a requirement</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#it-solutions"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:border-orange hover:bg-white/10 hover:text-orange"
              >
                <span>Browse all capabilities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right-Side Image: Large Rounded Organic Frame / Oval inspired by NEWFRONT reference */}
          <div className="lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[420px] aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-full overflow-hidden border border-white/15 shadow-2xl group bg-navy/40">
              <Image
                src={IMAGES.servicesHero.src}
                alt={IMAGES.servicesHero.alt}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0E17]/40 via-transparent to-transparent pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
