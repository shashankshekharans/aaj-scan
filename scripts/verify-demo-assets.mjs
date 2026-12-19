import { stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const cards = Array.from({ length: 12 }, (_, index) =>
  path.join(root, "demo", "synthetic-cards", `synthetic-card-${String(index + 1).padStart(2, "0")}.webp`),
);
const readmeImages = ["readme-hero.webp", "readme-screens.webp", "aaj-scan-logo-dark.webp"].map((file) => path.join(root, "docs", "assets", file));
// The launch-film preview is longer than a UI demo (37 s), so it has its own size cap.
const demos = [{ file: "aaj-scan-launch-preview.webp", width: 960, height: 540, maxBytes: 6_000_000 }];
const film = { file: "aaj-scan-launch.mp4", maxBytes: 15_000_000 };

for (const file of [...cards, ...readmeImages]) {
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

for (const demo of demos) {
  const file = path.join(root, "docs", "assets", demo.file);
  const details = await stat(file);
  if (details.size > demo.maxBytes) throw new Error(`${path.relative(root, file)} exceeds ${demo.maxBytes / 1_000_000} MB`);
  const metadata = await sharp(file, { animated: true }).metadata();
  if (metadata.format !== "webp") throw new Error(`${path.relative(root, file)} is not animated WebP`);
  if (metadata.width !== demo.width || metadata.pageHeight !== demo.height || (metadata.pages ?? 0) < 2) {
    throw new Error(`${path.relative(root, file)} has invalid animated dimensions`);
  }
}

const filmFile = path.join(root, "docs", "assets", film.file);
const filmDetails = await stat(filmFile);
if (filmDetails.size > film.maxBytes) throw new Error(`${path.relative(root, filmFile)} exceeds ${film.maxBytes / 1_000_000} MB`);

console.log(
  `Verified ${cards.length} synthetic cards, ${readmeImages.length} README images, ${demos.length} animated preview and the launch film.`,
);
