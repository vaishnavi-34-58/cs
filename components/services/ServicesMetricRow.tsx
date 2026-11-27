import { CountUpNumber } from "@/components/CountUpNumber";

export type ServiceMetricItem = {
  value: string;
  label: string;
  accent?: "orange" | "magenta";
};

/**
 * Four-column bold metric row inspired by Accenture's "Customer service now"
 * section. Displays factual Coral Swift platform and capability dimensions.
 */
export function ServicesMetricRow({
  eyebrow,
  heading,
  metrics,
  tone = "dark",
}: {
  eyebrow?: string;
  heading?: string;
  metrics: readonly ServiceMetricItem[];
  tone?: "dark" | "light";
}) {
  const isDark = tone === "dark";

  return (
    <section
      className={
        isDark
          ? "bg-[#061028] text-white"
          : "border-y border-line bg-soft text-navy"
      }
    >
      <div className="shell py-8 sm:py-10 lg:py-12">
        {(eyebrow || heading) && (
          <div className="mb-8 max-w-2xl sm:mb-10">
            {eyebrow && (
              <p
                className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                  isDark ? "text-orange" : "text-magenta"
                }`}
              >
                {eyebrow}
              </p>
            )}
            {heading && (
              <h2
                className={`mt-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl ${
                  isDark ? "!text-white" : "text-navy"
                }`}
              >
                {heading}
              </h2>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {metrics.map((metric) => {
            return (
              <div
                key={`${metric.value}-${metric.label}`}
                className={
                  isDark
                    ? "relative flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-200 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0"
                    : "relative flex flex-col justify-between rounded-xl border border-line bg-white p-5 shadow-xs transition-colors duration-200 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
                }
              >
                <div>
                  <span
                    aria-hidden="true"
                    className={`mb-3 block h-[2.5px] w-6 rounded-full sm:hidden ${
                      isDark ? "bg-orange" : "bg-magenta"
                    }`}
                  />
                  <p
                    className={`font-heading text-3xl font-bold tracking-tight tabular-nums sm:text-4xl lg:text-5xl ${
                      isDark ? "!text-white" : "text-navy"
                    }`}
                  >
                    <CountUpNumber value={metric.value} />
                  </p>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed sm:text-[14.5px] ${
                      isDark ? "text-white/80" : "text-navy2"
                    }`}
                  >
                    {metric.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

