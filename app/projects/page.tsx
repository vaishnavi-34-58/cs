import type { Metadata } from "next";
import { ProjectsEditorialShowcase } from "@/components/projects/ProjectsEditorialShowcase";
import { fetchBackendGet, type PublicContentItem } from "@/lib/api";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { getAvailableProjects, getCaseStudies } from "@/lib/site-sections";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Coral Swift project collaboration opportunities, completed engagements, and delivery case studies across IT and business operations.",
  openGraph: {
    title: "Projects | Coral Swift",
    description:
      "Project opportunities, completed deliveries, and enterprise case studies coordinated by Coral Swift Technologies.",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Coral Swift",
    description:
      "Project opportunities, completed deliveries, and enterprise case studies coordinated by Coral Swift Technologies.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams?: { tab?: string };
}) {
  const [availRes, csRes, cmsCompRes] = await Promise.all([
    getAvailableProjects({ page: 1, page_size: 100 }, { revalidate: 60 }),
    getCaseStudies({ page: 1, page_size: 100 }, { revalidate: 60 }),
    fetchBackendGet<PublicContentItem[]>(
      "/api/v1/content?category=Completed%20Projects&page=1&page_size=100",
      { revalidate: 60 }
    ),
  ]);

  const availableProjects =
    availRes.ok && Array.isArray(availRes.data) ? availRes.data : [];
  const caseStudies =
    csRes.ok && Array.isArray(csRes.data) ? csRes.data : [];
  const cmsCompleted =
    cmsCompRes.ok && Array.isArray(cmsCompRes.data) ? cmsCompRes.data : [];

  const availableTotal =
    availRes.ok && typeof availRes.meta?.total === "number"
      ? availRes.meta.total
      : undefined;
  const caseStudiesTotal =
    csRes.ok && typeof csRes.meta?.total === "number"
      ? csRes.meta.total
      : undefined;
  const cmsCompletedTotal =
    cmsCompRes.ok && typeof cmsCompRes.meta?.total === "number"
      ? cmsCompRes.meta.total
      : undefined;

  return (
    <ProjectsEditorialShowcase
      availableProjects={availableProjects}
      caseStudies={caseStudies}
      cmsCompleted={cmsCompleted}
      availableTotal={availableTotal}
      caseStudiesTotal={caseStudiesTotal}
      cmsCompletedTotal={cmsCompletedTotal}
      availableError={!availRes.ok ? availRes.message : null}
      caseStudiesError={!csRes.ok ? csRes.message : null}
      initialTab={searchParams?.tab}
    />
  );
}
