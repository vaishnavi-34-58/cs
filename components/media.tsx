import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type MediaImage = {
  src: string;
  alt: string;
  position?: string;
};

const ASPECT_CLASS = {
  wide: "aspect-[16/9]",
  photo: "aspect-[4/3]",
  landscape: "aspect-[3/2]",
  tall: "aspect-[3/4]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  banner: "aspect-[21/9]",
} as const;

export type MediaAspect = keyof typeof ASPECT_CLASS;

/**
 * Image-first navigation tile. The photograph fills the tile cleanly with a
 * readable navy gradient scrim and instant accessible hover/focus feedback.
 */
export function MediaTile({
  href,
  image,
  title,
  support,
  label,
  aspect = "photo",
  className = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
  priority = false,
  heading = "h3",
  titleClassName = "",
  supportClassName = "",
  children,
}: {
  href: string;
  image: MediaImage;
  title: string;
  support?: string;
  label?: string;
  aspect?: MediaAspect;
  className?: string;
  sizes?: string;
  priority?: boolean;
  heading?: "h2" | "h3" | "h4";
  titleClassName?: string;
  supportClassName?: string;
  children?: React.ReactNode;
}) {
  const Heading = heading;
  const hasCustomSizing = /\b(?:min-)?h-\[|\baspect-/.test(className);

  return (
    <Link
      href={href}
      className={`group relative isolate flex w-full min-w-0 overflow-hidden bg-navy outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
        hasCustomSizing ? "" : ASPECT_CLASS[aspect]
      } ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={
          image.position ? { objectPosition: image.position } : undefined
        }
      />

      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/10"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 ring-1 ring-inset ring-white/15 group-hover:ring-orange/80"
      />

      <span
        aria-hidden="true"
        className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center border border-white/35 bg-navy/60 text-white group-hover:border-orange group-hover:bg-orange group-hover:text-navy"
      >
        <ArrowRight className="h-4 w-4" />
      </span>

      <div className="relative mt-auto w-full p-5 sm:p-6">
        {label && (
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-orange">
            {label}
          </p>
        )}
        <Heading
          className={`font-heading text-lg font-semibold leading-snug !text-white sm:text-xl ${titleClassName}`}
        >
          {title}
        </Heading>
        {support && (
          <p
            className={`mt-2 line-clamp-3 max-w-md text-[13px] leading-relaxed text-white/80 ${supportClassName}`}
          >
            {support}
          </p>
        )}
        {children}
      </div>
    </Link>
  );
}

/**
 * Full-width image band with a restrained navy scrim and balanced vertical rhythm.
 */
export function MediaBanner({
  image,
  children,
  className = "",
  heightClassName = "min-h-[260px] sm:min-h-[320px]",
  overlay = "strong",
  priority = false,
  sizes = "100vw",
}: {
  image: MediaImage;
  children: React.ReactNode;
  className?: string;
  heightClassName?: string;
  overlay?: "strong" | "soft";
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={`relative isolate flex overflow-hidden bg-navy text-white ${heightClassName} ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={image.position ? { objectPosition: image.position } : undefined}
      />
      <span
        aria-hidden="true"
        className={
          overlay === "strong"
            ? "absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/55"
            : "absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/65 to-navy/25"
        }
      />
      <div className="relative shell flex w-full flex-col justify-center py-10 sm:py-12 lg:py-14">
        {children}
      </div>
    </div>
  );
}
