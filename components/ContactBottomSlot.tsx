import { CheckCircle2 } from "lucide-react";
import EnquiryStatusLookup from "@/components/EnquiryStatusLookup";
import type { ApiResult, SiteContactData } from "@/lib/api";

export default function ContactBottomSlot({
  siteContact,
}: {
  siteContact?: ApiResult<SiteContactData>;
}) {
  const verifiedFields =
    siteContact?.ok && siteContact.data
      ? Object.entries(siteContact.data).filter(
          ([, v]) => typeof v === "string" && v.trim().length > 0
        )
      : [];

  return (
    <div className="space-y-8">
      <div id="status">
        <EnquiryStatusLookup />
      </div>

      {verifiedFields.length > 0 && (
        <div className="rounded-md border border-navy/15 bg-[#FAF8F4]/70 p-6">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-navy" aria-hidden="true" />
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
              Direct Contact Details
            </h2>
          </div>
          <dl className="mt-4 grid grid-cols-1 gap-3 text-sm text-navy2 sm:grid-cols-2">
            {verifiedFields.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs font-medium text-navy2/70">
                  {k.replace(/_/g, " ")}
                </dt>
                <dd className="mt-0.5 font-medium text-navy">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
}
