"use client";

import { AsymmetricServiceGrid } from "@/components/services/AccentureEditorialGrid";
import type { ServiceDetail } from "@/lib/services-data";

/**
 * Enterprise service grid adhering to the approved asymmetric image-grid design:
 * - Large card on the left: occupying full height of grid.
 * - Two-column area on the right: smaller cards arranged in a balanced grid.
 * - Wide bottom card: horizontally stretched card spanning appropriate columns.
 * - Card content: ONLY service name and circular navigation arrow.
 * - Full-bleed photographs with dark gradient overlay.
 */
export function HpeServiceGrid({
  services,
}: {
  services: readonly ServiceDetail[];
  hideDescription?: boolean;
}) {
  return <AsymmetricServiceGrid services={services} layoutVariant="it" />;
}
