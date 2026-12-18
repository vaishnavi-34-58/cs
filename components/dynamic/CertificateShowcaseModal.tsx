"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Award, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import {
  formatPublicDate,
  resolveBackendMediaUrl,
  resolveSafeLinkUrl,
  type CertificationPublicOut,
} from "@/lib/site-sections";
import { SafeMediaImage } from "./SiteSectionPrimitives";

/**
 * Resolves the best displayable original image/preview source for a certification.
 */
export function resolveCertificateImageSrc(
  cert: Pick<CertificationPublicOut, "badge_image_url" | "verification_url">
): string | null {
  return (
    resolveBackendMediaUrl(cert.badge_image_url) ??
    resolveSafeLinkUrl(cert.verification_url) ??
    null
  );
}

/**
 * High-resolution modal lightbox displaying the original certificate image
 * with preserved aspect ratio, dark backdrop, X close button, outside-click,
 * Escape key dismissal, and background scroll lock.
 */
export function CertificateLightboxModal({
  certificate,
  onClose,
}: {
  certificate: CertificationPublicOut | null;
  onClose: () => void;
}) {
  const [zoomed, setZoomed] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setZoomed(false);
    setLoadFailed(false);
    setIsLoading(true);
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  const imageSrc = resolveCertificateImageSrc(certificate);
  const isLocal = Boolean(imageSrc && imageSrc.startsWith("/images/"));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      data-testid="certificate-lightbox-backdrop"
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#080B2E] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            {certificate.category && (
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#FF7A38] uppercase">
                {certificate.category}
              </p>
            )}
            <h3
              id="certificate-modal-title"
              className="truncate font-heading text-base font-bold text-white sm:text-lg"
            >
              {certificate.name}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {imageSrc && !loadFailed && (
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                aria-pressed={zoomed}
                aria-label={zoomed ? "Reset certificate zoom" : "Zoom in certificate"}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:border-[#FF7A38]/70 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A38]"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Reset</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Zoom</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:border-[#FF7A38]/70 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A38]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-auto p-4 sm:p-6">
          {!imageSrc || loadFailed ? (
            <div className="mx-auto flex max-w-md flex-col items-center justify-center rounded-lg border border-white/15 bg-white/5 px-6 py-12 text-center">
              <Award className="h-8 w-8 text-[#FF7A38]" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-white">
                Certificate document is currently unavailable.
              </p>
              <p className="mt-1 text-xs text-white/70">
                Please check back later for the published certificate image.
              </p>
            </div>
          ) : (
            <div
              className={`relative mx-auto aspect-square overflow-hidden rounded-sm border border-white/20 bg-white shadow-inner transition-all duration-200 ${
                zoomed ? "w-[155%] max-w-none sm:w-[940px]" : "w-full max-w-[640px]"
              }`}
            >
              {isLoading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#F7F8FA] text-navy2/75">
                  <div className="h-7 w-7 animate-spin rounded-full border-2 border-navy/20 border-t-[#D8561A]" />
                  <span className="text-xs font-medium">Loading certificate…</span>
                </div>
              )}
              <Image
                src={imageSrc}
                alt={`${certificate.name} original certificate`}
                fill
                unoptimized={!isLocal}
                sizes={zoomed ? "960px" : "(max-width: 768px) 92vw, 640px"}
                onLoad={() => setIsLoading(false)}
                onError={() => {
                  setIsLoading(false);
                  setLoadFailed(true);
                }}
                className="object-contain p-1.5 sm:p-2"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Staggered two-certificate showcase inside the sophisticated dark-navy container.
 * Used across both the standalone Certifications & Compliance page and the About page.
 */
export function StaggeredCertificateShowcaseGrid({
  items,
  onSelect,
}: {
  items: CertificationPublicOut[];
  onSelect: (certificate: CertificationPublicOut) => void;
}) {
  const isSingle = items.length === 1;

  return (
    <div
      className={
        isSingle
          ? "mx-auto max-w-lg"
          : "grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-10 lg:gap-16"
      }
    >
      {items.map((cert, index) => {
        const previewSrc = resolveCertificateImageSrc(cert);
        const description = cert.summary?.trim() || cert.description?.trim() || null;
        const issuedDate = formatPublicDate(cert.issued_date);
        const hasCertNumber = Boolean(cert.certificate_number?.trim());
        const isStaggeredLower = !isSingle && index % 2 === 1;

        return (
          <article
            key={cert.id}
            className={`group flex flex-col ${
              isStaggeredLower ? "md:mt-14 lg:mt-20" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect(cert)}
              aria-label={`View original certificate: ${cert.name}`}
              className="relative block w-full overflow-hidden rounded-sm border border-white/20 bg-[#F7F8FA] p-2.5 text-left shadow-[0_24px_56px_rgba(0,0,0,0.48)] transition-all duration-300 hover:border-[#FF7A38]/80 hover:brightness-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A38] sm:p-3.5"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-white">
                <SafeMediaImage
                  src={previewSrc}
                  alt={`${cert.name} certificate document`}
                  className="object-contain"
                  sizes="(max-width: 768px) 92vw, 44vw"
                  fallbackLabel={cert.name}
                />
              </div>
              <span className="pointer-events-none absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-md bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-sm backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                <Maximize2 className="h-3 w-3 text-[#FF7A38]" aria-hidden="true" />
                <span>Preview</span>
              </span>
            </button>

            <div className="mt-5 flex flex-col items-start">
              {(cert.category || cert.code) && (
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  {cert.category && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#FF7A38] uppercase">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {cert.category}
                    </span>
                  )}
                  {cert.code && (
                    <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-white/75">
                      {cert.code}
                    </span>
                  )}
                </div>
              )}

              <h3 className="font-heading text-lg font-bold tracking-tight text-white sm:text-xl">
                {cert.name}
              </h3>

              {description && (
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/75">
                  {description}
                </p>
              )}

              {(hasCertNumber || issuedDate) && (
                <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 border-t border-white/10 pt-3 text-xs text-white/70">
                  {hasCertNumber && (
                    <div className="flex items-center gap-1.5">
                      <dt className="text-white/50">Certificate No.</dt>
                      <dd className="font-semibold text-white/95 tabular-nums">
                        {cert.certificate_number}
                      </dd>
                    </div>
                  )}
                  {issuedDate && (
                    <div className="flex items-center gap-1.5">
                      <dt className="text-white/50">Issued</dt>
                      <dd className="font-semibold text-white/95 tabular-nums">
                        {issuedDate}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => onSelect(cert)}
                  className="inline-flex items-center gap-2 rounded-md border border-[#FF7A38]/40 bg-[#FF7A38]/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FF7A38] hover:bg-[#FF7A38] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A38]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Certificate</span>
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/**
 * Simple certificate badge list layout embedded on the About page
 * with centered overlay preview when clicking View Certificate.
 */
export function AboutCertificationsShowcase({
  certifications,
}: {
  certifications: CertificationPublicOut[];
}) {
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificationPublicOut | null>(null);

  if (certifications.length === 0) return null;

  return (
    <section
      id="certifications"
      aria-label="Certifications and Recognition"
      className="scroll-mt-24 border-t border-navy/10 bg-[#FAFBFD] py-12 text-navy sm:py-16"
    >
      <div className="shell">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          Certifications &amp; Recognition
        </h2>

        <ul className="mt-7 flex flex-wrap items-start gap-6 sm:gap-10">
          {certifications.map((cert) => (
            <li key={cert.id} className="flex flex-col items-start gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2 font-heading text-sm font-bold text-navy shadow-xs">
                <Award className="h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
                <span>{cert.name}</span>
              </span>

              <button
                type="button"
                onClick={() => setSelectedCertificate(cert)}
                className="inline-flex items-center gap-1.5 pl-1 text-xs font-semibold text-[#D8561A] transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Certificate</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <CertificateLightboxModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
