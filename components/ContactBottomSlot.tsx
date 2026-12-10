import { Mail, MapPin, Phone } from "lucide-react";
import type { ApiResult, SiteContactData } from "@/lib/api";
import { resolveDisplayContactEntries } from "@/lib/site";

function formatFieldLabel(key: string): string {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export default function ContactBottomSlot({
  siteContact,
}: {
  siteContact?: ApiResult<SiteContactData>;
}) {
  const verifiedFields = resolveDisplayContactEntries(siteContact);

  if (verifiedFields.length === 0) {
    return null;
  }

  return (
    <div className="rounded-md border border-navy/15 bg-[#FAF8F4]/70 p-6">
      <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
        Direct Contact Details
      </h2>
      <dl className="mt-4 grid grid-cols-1 gap-4 text-sm text-navy2 sm:grid-cols-2">
        {verifiedFields.map(([key, value]) => {
          const trimmed = value.trim();
          const lowerKey = key.toLowerCase();
          const isEmail = lowerKey.includes("email");
          const isPhone = lowerKey.includes("phone") || lowerKey.includes("tel");

          return (
            <div key={key} className="flex items-start gap-2.5">
              {isEmail ? (
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
              ) : isPhone ? (
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
              ) : (
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8561A]" aria-hidden="true" />
              )}
              <div className="min-w-0">
                <dt className="text-xs font-medium text-navy2/70">
                  {formatFieldLabel(key)}
                </dt>
                <dd className="mt-0.5 break-words font-medium text-navy">
                  {isEmail ? (
                    <a
                      href={`mailto:${trimmed}`}
                      className="text-navy underline underline-offset-2 transition-colors hover:text-[#D8561A]"
                    >
                      {trimmed}
                    </a>
                  ) : isPhone ? (
                    <a
                      href={`tel:${trimmed.replace(/[^+\d]/g, "")}`}
                      className="text-navy underline underline-offset-2 transition-colors hover:text-[#D8561A]"
                    >
                      {trimmed}
                    </a>
                  ) : (
                    <span>{trimmed}</span>
                  )}
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
