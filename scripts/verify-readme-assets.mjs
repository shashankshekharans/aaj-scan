import { stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Keeps the README's committed media small and free of hidden metadata.
const root = process.cwd();
const assets = path.join(root, "docs", "assets");
const images = ["readme-hero.webp", "readme-screens.webp", "aaj-scan-logo-dark.webp"];
const film = { file: "aaj-scan-launch.mp4", maxBytes: 15_000_000 };

for (const name of images) {
  const file = path.join(assets, name);
  const details = await stat(file);
  if (details.size > 500_000) throw new Error(`${path.relative(root, file)} exceeds 500 KB`);
  const metadata = await sharp(file).metadata();
  if (metadata.format !== "webp") throw new Error(`${path.relative(root, file)} is not WebP`);
  if (!metadata.width || !metadata.height || Math.max(metadata.width, metadata.height) > 1_600) {
    throw new Error(`${path.relative(root, file)} has invalid dimensions`);
  }
  if (metadata.exif || metadata.icc || metadata.xmp || metadata.iptc) {
    throw new Error(`${path.relative(root, file)} still contains metadata`);
  }
}

const filmFile = path.join(assets, film.file);
const filmDetails = await stat(filmFile);
if (filmDetails.size > film.maxBytes) throw new Error(`${path.relative(root, filmFile)} exceeds ${film.maxBytes / 1_000_000} MB`);

console.log(`Verified ${images.length} README images and the launch film.`);
