import type { Metadata } from "next";
import { Suspense } from "react";
import ContactFormClient from "@/components/ContactFormClient";
import ContactBottomSlot from "@/components/ContactBottomSlot";
import EnquiryStatusLookup from "@/components/EnquiryStatusLookup";
import { getSiteContact } from "@/lib/api";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Send a corporate enquiry to Coral Swift, discuss collaboration or project needs, or check submitted reference status.",
  openGraph: {
    title: "Contact Us | Coral Swift",
    description:
      "Connect with Coral Swift for general enquiries, IT and Non-IT collaboration questions, or reference status lookup.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Coral Swift",
    description:
      "Connect with Coral Swift for general enquiries, IT and Non-IT collaboration questions, or reference status lookup.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export const revalidate = 60;

export default async function ContactPage() {
  const siteContactRes = await getSiteContact();
  const bottomSlot = (
    <div className="space-y-8">
      <ContactBottomSlot siteContact={siteContactRes} />
      <div id="status" className="scroll-mt-24">
        <EnquiryStatusLookup />
      </div>
    </div>
  );

  return (
    <Suspense fallback={<ContactFormClient bottomSlot={bottomSlot} />}>
      <ContactFormClient bottomSlot={bottomSlot} />
    </Suspense>
  );
}
