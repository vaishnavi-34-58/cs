import fs from "fs";
import path from "path";
import { SERVICES_PRESENTATION_MAP } from "../lib/services-presentation-data.ts";
import { CAPABILITY_IMAGE_MANIFEST } from "./setup-capability-images.mjs";

const manifestMap = new Map();
for (const item of CAPABILITY_IMAGE_MANIFEST) {
  manifestMap.set(`${item.slug}::${item.catId}::${item.cardIdx}`, item);
}

// Build map: cardTitle -> { src, alt }
const titleToImage = new Map();
for (const [slug, serviceData] of Object.entries(SERVICES_PRESENTATION_MAP)) {
  for (const cat of serviceData.categories) {
    cat.cards.forEach((card, idx) => {
      const manifestItem = manifestMap.get(`${slug}::${cat.id}::${idx}`);
      if (!manifestItem) {
        throw new Error(`Missing manifest item for ${slug}::${cat.id}::${idx}`);
      }
      titleToImage.set(card.title, {
        src: `/images/capabilities/${slug}-${cat.id}-${idx}.jpg`,
        alt: manifestItem.alt,
      });
    });
  }
}

console.log("Total mapped titles:", titleToImage.size);

const filePath = path.resolve(process.cwd(), "lib/services-presentation-data.ts");
let fileContent = fs.readFileSync(filePath, "utf8");

// Update interface
fileContent = fileContent.replace(
  `export interface ServicePresentationCard {
  title: string;
  description: string;
  businessValue?: string;
}`,
  `export interface ServicePresentationCard {
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  businessValue?: string;
}`
);

// For each title, insert the image property right before `description:`
let matchCount = 0;
for (const [title, img] of titleToImage.entries()) {
  // Look for:
  // title: "..."
  // description:
  const searchPattern = `title: "${title}",`;
  if (!fileContent.includes(searchPattern)) {
    console.error("Could not find pattern for title:", title);
    continue;
  }
  const replacement = `title: "${title}",
            image: {
              src: "${img.src}",
              alt: "${img.alt.replace(/"/g, '\\"')}",
            },`;
  fileContent = fileContent.replace(searchPattern, replacement);
  matchCount++;
}

console.log(`Successfully injected images into ${matchCount} cards.`);
fs.writeFileSync(filePath, fileContent, "utf8");
console.log("Updated lib/services-presentation-data.ts successfully!");
