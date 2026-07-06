import { copyFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const sharp = require("/Users/the_blessed_one/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp");

const outputDir = path.resolve("public/three-d");

const videoSource =
  "/Users/the_blessed_one/Library/CloudStorage/GoogleDrive-dbl.art.design@gmail.com/My Drive/Projects/3D Printing/DYFS/0001-0130.mp4";

const images = [
  [
    "/Users/the_blessed_one/Library/CloudStorage/GoogleDrive-dbl.art.design@gmail.com/My Drive/Projects/Mbak Lilis/Milklab/Ready files/Milklab Booth 1.jpg",
    "milklab-booth-01.webp",
  ],
  [
    "/Users/the_blessed_one/Library/CloudStorage/GoogleDrive-dbl.art.design@gmail.com/My Drive/Projects/Mbak Lilis/Milklab/Ready files/Milklab Booth 2.jpg",
    "milklab-booth-02.webp",
  ],
  [
    "/Users/the_blessed_one/Library/CloudStorage/GoogleDrive-dbl.art.design@gmail.com/My Drive/Projects/Mbak Lilis/Milklab/Ready files/Milklab Booth 3.jpg",
    "milklab-booth-03.webp",
  ],
  [
    "/Users/the_blessed_one/Library/CloudStorage/GoogleDrive-dbl.art.design@gmail.com/My Drive/Portfolio (freelance version)/Portfolio (General)/Assets/Sanur shop_V.2 (1).png",
    "sanur-shop.webp",
  ],
  [
    "/Users/the_blessed_one/Library/CloudStorage/GoogleDrive-dbl.art.design@gmail.com/My Drive/Portfolio (freelance version)/Portfolio (General)/Assets/Side 1.png",
    "exhibition-booth-side.webp",
  ],
  [
    "/Users/the_blessed_one/Library/CloudStorage/GoogleDrive-dbl.art.design@gmail.com/My Drive/Portfolio (freelance version)/Portfolio (General)/Assets/WhatsApp Image 2024-05-01 at 10.42.34.jpeg",
    "display-stand.webp",
  ],
];

await mkdir(outputDir, { recursive: true });
await copyFile(videoSource, path.join(outputDir, "dyfs-print-motion.mp4"));

for (const [input, output] of images) {
  await sharp(input)
    .rotate()
    .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(outputDir, output));
}

console.log(`Prepared ${images.length} images and 1 video in ${outputDir}`);
