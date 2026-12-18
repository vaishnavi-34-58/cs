export interface ParsedCaseStudySolution {
  overviewNarrative: string;
  keyFeatures: string[];
  technologies: string[];
}

/**
 * Extracts structured `Key features:` and `Technologies used:` lines from
 * backend CaseStudy `solution` text without inventing missing content.
 */
export function parseCaseStudySolution(
  solution: string | null | undefined,
  extraTags: string[] = []
): ParsedCaseStudySolution {
  const raw = (solution ?? "").trim();
  const keyFeatures: string[] = [];
  const techList: string[] = [];
  const narrativeParts: string[] = [];

  if (raw) {
    const blocks = raw
      .split(/\r?\n\s*\r?\n|\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    for (const block of blocks) {
      const featuresMatch = block.match(/^key\s+features\s*:\s*(.+)$/i);
      if (featuresMatch) {
        const items = featuresMatch[1]
          .replace(/\.$/, "")
          .split(/\s*,\s*|\s+and\s+/i)
          .map((item) => item.trim())
          .filter(Boolean);
        keyFeatures.push(...items);
        continue;
      }

      const techMatch = block.match(/^technologies\s+used\s*:\s*(.+)$/i);
      if (techMatch) {
        const items = techMatch[1]
          .replace(/\.$/, "")
          .split(/\s*,\s*/)
          .map((item) => item.trim())
          .filter(Boolean);
        techList.push(...items);
        continue;
      }

      narrativeParts.push(block);
    }
  }

  const seenTech = new Set<string>();
  const technologies: string[] = [];
  for (const item of [...techList, ...extraTags]) {
    const clean = item.trim();
    const key = clean.toLowerCase();
    if (clean && !seenTech.has(key)) {
      seenTech.add(key);
      technologies.push(clean);
    }
  }

  return {
    overviewNarrative: narrativeParts.join("\n\n") || raw,
    keyFeatures,
    technologies,
  };
}
