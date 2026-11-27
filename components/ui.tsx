import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

export type Crumb = {
  label: string;
  href?: string;
};

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`shell ${className}`}>{children}</div>;
}

export function Breadcrumb({
  items,
  dark = false,
}: {
  items: Crumb[];
  dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          dark ? "text-white/65" : "text-muted"
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={dark ? "hover:text-white" : "hover:text-navy"}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={dark ? "text-white" : "font-semibold text-navy"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Eyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <p className={`eyebrow ${dark ? "eyebrow-light" : ""}`}>{children}</p>
  );
}

export function EditorialHero({
  eyebrow,
  title,
  lead,
  image,
  metaBar,
  children,
  compactTop = false,
}: {
  eyebrow?: string;
  title: string;
  lead: string;
  image: { src: string; alt: string };
  metaBar?: readonly { label: string; value: string }[];
  children?: React.ReactNode;
  compactTop?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy via-navy/88 to-navy/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/15 to-transparent"
      />

      <div
        className={`relative shell flex w-full flex-col ${
          compactTop
            ? "min-h-[440px] lg:min-h-[480px] xl:min-h-[520px] justify-start pt-6 sm:pt-8 lg:pt-10 pb-12 sm:pb-14 lg:pb-16"
            : "min-h-[480px] lg:min-h-[520px] xl:min-h-[560px] justify-center py-16 sm:py-20 lg:py-24 xl:py-28"
        }`}
      >
        <div className="max-w-3xl">
          {eyebrow && (
            <div className="mb-4">
              <Eyebrow dark>{eyebrow}</Eyebrow>
            </div>
          )}
          <h1 className="text-balance text-display font-bold !text-white">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
            {lead}
          </p>
          {children && <div className="mt-7">{children}</div>}
        </div>

        {metaBar && metaBar.length > 0 && (
          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-white/15 pt-5 sm:grid-cols-3">
            {metaBar.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[14.5px] font-medium leading-snug text-white/90">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  tone = "white",
  image,
  imageHeight,
  aside,
  children,
  metaBar,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: "navy" | "soft" | "white";
  image?: {
    src: string;
    alt: string;
    caption?: string;
    priority?: boolean;
    objectPosition?: string;
  };
  imageHeight?: "compact" | "regular" | "tall";
  aside?: React.ReactNode;
  children?: React.ReactNode;
  metaBar?: readonly { label: string; value: string }[];
}) {
  const isDark = tone === "navy";
  const bgClass = {
    navy: "bg-navy text-white",
    soft: "bg-soft text-navy",
    white: "bg-white text-navy",
  }[tone];

  const hasRightColumn = Boolean(image || aside);

  // Content-aware image height selection
  const resolvedHeightClass = (() => {
    if (imageHeight === "compact") return "lg:h-[300px] xl:h-[330px]";
    if (imageHeight === "tall") return "lg:h-[390px] xl:h-[430px]";
    if (imageHeight === "regular") return "lg:h-[350px] xl:h-[390px]";

    // Automatic content-aware balance:
    if (!lead && !children) return "lg:h-[280px] xl:h-[310px]";
    if (children || (metaBar && metaBar.length > 0)) return "lg:h-[350px] xl:h-[390px]";
    return "lg:h-[330px] xl:h-[360px]";
  })();

  return (
    <section className={bgClass}>
      <div className="shell min-h-[480px] lg:min-h-[520px] xl:min-h-[540px] flex flex-col justify-center py-14 sm:py-16 lg:py-20 xl:py-24">
        <div
          className={
            hasRightColumn
              ? "grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              : ""
          }
        >
          <div className={hasRightColumn ? "lg:col-span-6" : "max-w-4xl"}>
            {eyebrow && (
              <div className="mb-3">
                <Eyebrow dark={isDark}>{eyebrow}</Eyebrow>
              </div>
            )}
            <h1
              className={`text-balance text-display-sm font-bold ${
                isDark ? "!text-white" : "text-navy"
              }`}
            >
              {title}
            </h1>
            {lead && (
              <p
                className={`mt-4 max-w-lg text-pretty text-base leading-relaxed sm:text-lg ${
                  isDark ? "text-white/80" : "text-navy2"
                }`}
              >
                {lead}
              </p>
            )}
            {children && <div className="mt-6">{children}</div>}
          </div>

          {image && (
            <div className="min-w-0 lg:col-span-6">
              <figure className="flex flex-col items-start">
                <div
                  className={`relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto ${resolvedHeightClass} w-full overflow-hidden rounded-xl sm:rounded-2xl border ${
                    isDark ? "border-white/15" : "border-navy/10"
                  } bg-navy shadow-xl`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    style={{ objectPosition: image.objectPosition ?? "center" }}
                    priority={image.priority}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent"
                  />
                </div>
                {image.caption && (
                  <figcaption
                    className={`mt-2.5 max-w-md text-[13px] leading-relaxed ${
                      isDark ? "text-white/60" : "text-muted"
                    }`}
                  >
                    {image.caption}
                  </figcaption>
                )}
              </figure>
            </div>
          )}

          {!image && aside && <div className="min-w-0 lg:col-span-6">{aside}</div>}
        </div>

        {metaBar && metaBar.length > 0 && (
          <dl
            className={`mt-8 grid grid-cols-1 gap-4 border-t pt-5 sm:grid-cols-3 ${
              isDark ? "border-white/15" : "border-navy/15"
            }`}
          >
            {metaBar.map((item) => (
              <div key={item.label}>
                <dt
                  className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                    isDark ? "text-orange" : "text-magenta"
                  }`}
                >
                  {item.label}
                </dt>
                <dd
                  className={`mt-1 text-[14.5px] font-medium leading-snug ${
                    isDark ? "text-white/90" : "text-navy"
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  action,
  tone = "white",
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  action?: React.ReactNode;
  tone?: "white" | "soft" | "warm" | "navy";
  children: React.ReactNode;
}) {
  const bg = {
    white: "bg-white text-navy2",
    soft: "bg-soft text-navy2",
    warm: "bg-warm text-navy2",
    navy: "bg-navy text-white",
  }[tone];

  const isDark = tone === "navy";

  return (
    <section id={id} className={bg}>
      <div className="shell section-space">
        {(title || intro || eyebrow || action) && (
          <div className="mb-8 flex flex-col justify-between gap-6 md:mb-10 md:flex-row md:items-end">
            <div className="max-w-3xl">
              {eyebrow && (
                <div className="mb-3">
                  <Eyebrow dark={isDark}>{eyebrow}</Eyebrow>
                </div>
              )}
              {title && (
                <h2
                  className={`text-balance text-section-title font-semibold ${
                    isDark ? "!text-white" : "text-navy"
                  }`}
                >
                  {title}
                </h2>
              )}
              {intro && (
                <p
                  className={`mt-3 max-w-xl text-pretty text-base leading-relaxed sm:text-[17px] ${
                    isDark ? "text-white/75" : "text-navy2"
                  }`}
                >
                  {intro}
                </p>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function Cta({
  href,
  children,
  variant = "solid",
  arrow = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "gradient" | "line" | "light" | "light-line" | "text";
  arrow?: boolean;
  className?: string;
}) {
  const styles = {
    solid: "bg-navy text-white hover:bg-navy2",
    gradient: "bg-swift-cta text-white hover:opacity-95",
    line: "border border-navy/20 bg-white text-navy hover:border-navy hover:bg-soft",
    light: "bg-white text-navy hover:bg-warm",
    "light-line": "border border-white/35 bg-transparent text-white hover:border-white hover:bg-white/10",
    text: "px-0 text-navy hover:text-magenta",
  }[variant];

  return (
    <Link
      href={href}
      className={`group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm px-6 py-2.5 text-sm font-semibold ${styles} ${className}`}
    >
      <span>{children}</span>
      {arrow && (
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-sm font-semibold ${
        dark ? "text-orange hover:text-white" : "text-navy hover:text-magenta"
      }`}
    >
      <span>{children}</span>
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export function Note({
  title,
  children,
  tone = "warm",
}: {
  title?: string;
  children: React.ReactNode;
  tone?: "warm" | "soft";
}) {
  return (
    <div
      className={`mt-8 max-w-2xl border-t border-navy/15 pt-4 text-[15px] leading-relaxed text-navy2 ${
        tone === "warm" ? "border-orange/40" : ""
      }`}
    >
      {title && (
        <p className="mb-1.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-navy">
          {title}
        </p>
      )}
      <div>{children}</div>
    </div>
  );
}
