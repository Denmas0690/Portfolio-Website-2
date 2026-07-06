import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const sharp = require("/Users/the_blessed_one/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp");

const sourceDir =
  "/Users/the_blessed_one/Library/CloudStorage/GoogleDrive-dbl.art.design@gmail.com/My Drive/Portfolio (freelance version)/Portfolio (Packaging)/Assets";
const outputDir = path.resolve("public/packaging");
const lifestyleCover =
  "/Users/the_blessed_one/Downloads/WhatsApp Image 2026-06-24 at 19.00.41 (1).jpeg";
const doorSignage =
  "/Users/the_blessed_one/Library/CloudStorage/GoogleDrive-dbl.art.design@gmail.com/My Drive/Identity/BOLD/Door Signage/Door Signage - B (remake) (portfolio).jpg";

const images = [
  ["DSC00469.jpg", "wrapped-shirt.webp", 1800],
  ["DSC00473.jpg", "retail-strap.webp", 1800],
  ["2nd Tree Packaging.jpg", "second-tree-dieline.webp", 1800],
  ["Hanging Chair Packaging_V.2.jpg", "hanging-chair-dieline.webp", 1500],
  ["Lightest Strap Packaging.jpg", "lightest-strap-dieline.webp", 1500],
  ["Moon Chair Packaging.jpg", "moon-chair-mockup.webp", 1200],
  ["Pegs Packaging.jpg", "pegs-dieline.webp", 1500],
  ["Retraceable Key Chain (3 cm) Packaging.jpg", "keychain-dieline.webp", 1500],
  ["Shipping Box (New).jpg", "shipping-box-dieline.webp", 1800],
  ["T-Shirt Packaging.jpg", "tshirt-dieline.webp", 1500],
];

await mkdir(outputDir, { recursive: true });

await sharp(lifestyleCover)
  .rotate()
  .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
  .webp({ quality: 84 })
  .toFile(path.join(outputDir, "lifestyle-cover.webp"));

await sharp(doorSignage)
  .rotate()
  .rotate(90)
  .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
  .webp({ quality: 84 })
  .toFile(path.join(outputDir, "door-signage-dieline.webp"));

for (const [input, output, width] of images) {
  await sharp(path.join(sourceDir, input))
    .rotate()
    .resize({ width, height: width, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(outputDir, output));
}

console.log(`Prepared ${images.length + 2} images in ${outputDir}`);
