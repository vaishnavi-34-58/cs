import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServiceImage } from "@/lib/services-data";

/**
 * Document Processing & Corporate Back-office alternating left/right layout:
 * Matches reference guide (media_1795597650116_70a2e680.jpg):
 * - Two spacious horizontal rows.
 * - Row 1: Image on left, Solution title/arrow on right.
 * - Row 2: Solution title/arrow on left, Image on right.
 * - Alternating alignment with generous whitespace.
 * - Concise, prominent solution titles with clickable arrow icon.
 * - Entire row is interactive and clickable.
 * - No decorative numbering (no 01, 02).
 * - No unnecessary descriptions, subtitles, or extra content.
 */
export function DocumentProcessingAlternatingRows() {
  const dataEntryImg = getServiceImage("data-entry-and-document-processing");
  const backofficeImg = getServiceImage("back-office-support");

  return (
    <div className="space-y-6 sm:space-y-8 lg:space-y-10">
      {/* Row 1: Image Left, Title Right */}
      <Link
        href="/services/data-entry-and-document-processing"
        className="group grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-magenta"
      >
        {/* Left: Compact Rectangular Image */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[16/10] w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[420px] overflow-hidden rounded-xl sm:rounded-2xl bg-navy shadow-card">
            <Image
              src={dataEntryImg.src}
              alt={dataEntryImg.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </div>

        {/* Right: Solution Title & Arrow (subordinate to main section heading) */}
        <div className="flex items-center gap-3 lg:col-span-7 lg:pl-4">
          <h4 className="font-heading text-lg sm:text-xl lg:text-[22px] font-bold tracking-tight text-navy transition-colors duration-200 group-hover:text-magenta leading-snug">
            Data Entry and Document Processing
          </h4>
          <ArrowRight
            className="h-5 w-5 shrink-0 text-navy transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-magenta"
            aria-hidden="true"
          />
        </div>
      </Link>

      {/* Row 2: Title Left, Image Right */}
      <Link
        href="/services/back-office-support"
        className="group grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-magenta"
      >
        {/* Left on desktop: Solution Title & Arrow (subordinate to main section heading) */}
        <div className="order-2 flex items-center gap-3 lg:order-1 lg:col-span-7 lg:pr-4">
          <h4 className="font-heading text-lg sm:text-xl lg:text-[22px] font-bold tracking-tight text-navy transition-colors duration-200 group-hover:text-magenta leading-snug">
            Back-office Support
          </h4>
          <ArrowRight
            className="h-5 w-5 shrink-0 text-navy transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-magenta"
            aria-hidden="true"
          />
        </div>

        {/* Right on desktop: Compact Rectangular Image aligned to the right */}
        <div className="order-1 flex lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative aspect-[16/10] w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[420px] overflow-hidden rounded-xl sm:rounded-2xl bg-navy shadow-card">
            <Image
              src={backofficeImg.src}
              alt={backofficeImg.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </div>
      </Link>
    </div>
  );
}
