"use client";

import { useEffect, useState } from "react";

const REFERENCE_ZONES = [
  { label: "US Eastern (ET)", zone: "America/New_York" },
  { label: "US Pacific (PT)", zone: "America/Los_Angeles" },
  { label: "Coordinated Universal (UTC)", zone: "UTC" },
  { label: "India Standard (IST)", zone: "Asia/Kolkata" },
] as const;

export default function TimezoneHelper() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="border-t border-navy/20 pt-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-magenta">
        Cross-border time reference
      </p>
      <h2 className="mt-2 font-heading text-xl font-semibold text-navy">
        International Overlap Clock (UTC Anchor)
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-navy2">
        Meeting slot times in this intake use UTC so international teams align
        unambiguously across regions:
      </p>

      <dl className="mt-5 border-t border-navy/15 text-sm">
        {REFERENCE_ZONES.map((item) => {
          const formatted = now
            ? new Intl.DateTimeFormat("en-US", {
                timeZone: item.zone,
                weekday: "short",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              }).format(now)
            : "—";

          return (
            <div
              key={item.zone}
              className="flex items-center justify-between gap-2 border-b border-navy/15 py-3"
            >
              <dt className="text-navy2">{item.label}</dt>
              <dd className="font-semibold tabular-nums text-navy">
                {formatted}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
