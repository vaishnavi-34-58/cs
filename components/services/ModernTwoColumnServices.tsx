"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceDetail } from "@/lib/services-data";
import { getServiceImage } from "@/lib/services-data";

interface ModernTwoColumnServicesProps {
  services: readonly ServiceDetail[];
}

type ServiceTab = "all" | "it" | "non-it";

export function ModernTwoColumnServices({ services }: ModernTwoColumnServicesProps) {
  const [activeTab, setActiveTab] = useState<ServiceTab>("all");

  const itCount = services.filter((s) => s.category === "it").length;
  const nonItCount = services.filter((s) => s.category === "non-it").length;

  const filteredServices = services.filter((service) => {
    if (activeTab === "it") return service.category === "it";
    if (activeTab === "non-it") return service.category === "non-it";
    return true;
  });

  return (
    <section
      id="services"
      className="scroll-mt-28 bg-[#FCFDFF] py-16 sm:py-20 lg:py-24 [font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] [&_h2]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] [&_h3]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] [&_p]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] [&_span]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] [&_button]:![font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif]"
    >
      <div className="shell max-w-7xl mx-auto">
        {/* Centered Section Header Matching Reference Screenshot */}
        <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-navy leading-none">
            <span className="font-light tracking-[0.22em] text-slate-800 uppercase text-[0.88em]">OUR</span>{" "}
            <span className="inline-block text-slate-400 mx-2 sm:mx-3 font-light text-2xl sm:text-3xl lg:text-4xl align-middle" aria-hidden="true">
              ⇢
            </span>{" "}
            <span className="font-extrabold tracking-tight text-navy uppercase">SERVICES</span>
          </h2>
          <p className="mt-3.5 text-[15px] sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            Empowering Your Business with Tailored Solutions
          </p>

          {/* Logical Grouping Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="tablist" aria-label="Service categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "all"}
              onClick={() => setActiveTab("all")}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "all"
                  ? "bg-navy text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy"
              }`}
            >
              All Solutions ({services.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "it"}
              onClick={() => setActiveTab("it")}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "it"
                  ? "bg-navy text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy"
              }`}
            >
              Enterprise IT ({itCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "non-it"}
              onClick={() => setActiveTab("non-it")}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "non-it"
                  ? "bg-navy text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy"
              }`}
            >
              Non-IT Operations ({nonItCount})
            </button>
          </div>
        </div>

        {/* Two-Column Responsive Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-8 items-stretch">
          {filteredServices.map((service, index) => {
            const image = getServiceImage(service.slug);
            const num = String(index + 1).padStart(2, "0");

            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] sm:rounded-[34px] border border-slate-200/80 bg-gradient-to-br from-[#F7FAFE] via-[#FFFFFF] to-[#EFF4FB] p-7 sm:p-9 lg:p-10 shadow-xs transition-all duration-300 hover:border-orange/60 hover:shadow-xl hover:-translate-y-1 min-h-[340px] sm:min-h-[360px]"
              >
                {/* Soft Pastel Iridescent Ambient Gradient Layers Matching Reference */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-50 bg-[linear-gradient(115deg,transparent_20%,rgba(255,255,255,0.95)_45%,rgba(224,242,254,0.45)_50%,transparent_75%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -left-16 h-52 w-52 rounded-full bg-gradient-to-br from-cyan-200/25 via-blue-200/20 to-transparent blur-2xl opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 rounded-full bg-gradient-to-tl from-purple-200/30 via-cyan-200/20 to-transparent blur-2xl"
                />

                {/* Top-Left Content: Number, Service Title, Description & Action */}
                <div className="relative z-10 max-w-[62%] sm:max-w-[60%]">
                  <div className="flex items-baseline gap-2.5 sm:gap-3">
                    <span className="text-xl sm:text-2xl font-bold text-slate-900 shrink-0">
                      {num}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 leading-snug group-hover:text-orange transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-3.5 text-xs sm:text-[14px] leading-relaxed text-slate-600 line-clamp-3 sm:line-clamp-4">
                    {service.shortSummary}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-orange group-hover:text-navy transition-colors">
                    <span>Explore capability</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Lower-Right Visual: Circular Masked Asset with White Border & Subtle Shadow */}
                <div className="absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 h-40 w-40 sm:h-52 sm:w-52 lg:h-56 lg:w-56 overflow-hidden rounded-full border-[5px] border-white shadow-xl shadow-slate-300/40 ring-1 ring-slate-200/60 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-x-1 group-hover:-translate-y-1">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 160px, (max-width: 1024px) 210px, 230px"
                    className="object-cover"
                    loading="eager"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-tr from-[#080B2E]/15 via-transparent to-transparent"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Understated Bottom Navigation Link */}
        <div className="mt-12 sm:mt-14 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-navy shadow-xs hover:border-orange hover:text-orange transition-all duration-200"
          >
            <span>View all 13 delivery capabilities on the Solutions page</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
