import type { Metadata } from "next";
import StrategicDiscussionClient from "@/components/StrategicDiscussionClient";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Strategic Discussions",
  description:
    "Initiate confidential executive enquiries with Coral Swift covering strategic partnerships, business integration, or merger discussions.",
  openGraph: {
    title: "Strategic Discussions | Coral Swift",
    description:
      "Dedicated confidential intake flow for strategic partnerships, integration, and merger discussions.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function StrategicDiscussionsPage() {
  return <StrategicDiscussionClient />;
}
