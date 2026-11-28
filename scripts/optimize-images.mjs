// Converts the full-resolution originals in assets/originals into responsive,
// web-ready files in public/media and writes src/data/media.json (dimensions,
// srcset widths and a tiny blurred placeholder for each image).
//
// Run with: npm run images   (only needed when originals change)

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets/originals");
const OUT = path.join(ROOT, "public/media");
const MANIFEST = path.join(ROOT, "src/data/media.json");

const PHOTO_WIDTHS = [480, 828, 1280, 1920];
// JPEG is only the fallback for the ~3% of browsers without AVIF/WebP.
const JPEG_MAX = 1280;

// slug -> source file (+ optional alt text used as a default)
const PHOTOS = {
  "quad-gorge-blue-sky": { file: "rides/I10.jpg", alt: "Orange-framed ATV parked above the Bovilla gorge under a blue sky" },
  "quads-flags-lake": { file: "rides/I2.jpg", alt: "Two quads with Moto Rent flags at a viewpoint over the turquoise Bovilla Reservoir" },
  "convoy-mountain": { file: "rides/I3.jpg", alt: "Three riders lined up on their quads below the Bovilla mountain ridge" },
  "quads-viewpoint-lake": { file: "rides/I4.jpg", alt: "Quads parked on a rocky lookout with the reservoir below" },
  "quad-front-lake": { file: "rides/I5.jpg", alt: "Front view of an orange-framed quad with two helmets, lake in the background" },
  "convoy-ridge": { file: "rides/I6.jpg", alt: "Group of riders on quads in front of the limestone peak" },
  "quad-lake-overlook": { file: "rides/I7.jpg", alt: "Quad with helmets on the seat overlooking the Bovilla Reservoir" },
  "rider-child-lakeside": { file: "rides/I8.jpg", alt: "Adult and child on a quad at the edge of the turquoise lake" },
  "rider-green-quad": { file: "rides/I9.jpg", alt: "Rider in a helmet on a lime-green quad on a grassy trail" },
  "riders-forest-trail": { file: "rides/I1.jpg", alt: "Two riders on a quad on a forest dirt trail" },
  "convoy-wide": { file: "rides/group.jpg", alt: "Three riders on quads on the dirt road beneath the mountains" },
  "quad-gorge-crop": { file: "images/I10.jpg", alt: "Quad on a gravel road above the Bovilla gorge" },
  "quads-flags-crop": { file: "images/I4.jpg", alt: "Quads with flags at the reservoir viewpoint" },
  // images/I5.jpg is byte-identical to rides/I5.jpg, so it shares "quad-front-lake".
  "reservoir-aerial": { file: "images/bovilla1.png", alt: "Aerial view of the turquoise Bovilla Reservoir between green hills" },
  "reservoir-gorge": { file: "images/bovilla2.png", alt: "The Bovilla Reservoir beneath a steep limestone cliff" },
  "trail-group-stock": { file: "images/group.png", alt: "Group of riders on a dirt trail" },
  "coastal-convoy-stock": { file: "images/trail2.png", alt: "Line of quads on a coastal road" },
  "coastal-riders-stock": { file: "images/trail1.png", alt: "Riders cheering on quads on a sunny road" },
};

// Cut-out graphics: keep transparency, no huge widths.
const GRAPHICS = {
  "quad-orange-studio": { file: "images/quad1.png", widths: [350] },
  "quad-white-studio": { file: "images/quad2.png", widths: [549] },
  "quad-illustration": { file: "images/quad.png", widths: [256, 512] },
  "ca-webservices-logo": { file: "images/CALogo.png", widths: [128, 256] },
};

const LOGO_SRC = "images/logo-motorent.jpg";
const LOGO_CROP = { left: 90, top: 495, width: 720, height: 610 }; // full badge
const MARK_CROP = { left: 222, top: 500, width: 452, height: 276 }; // quad mark only

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

async function lqip(input) {
  const buf = await sharp(input).rotate().resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();
  return `data:image/webp;base64,${buf.toString("base64")}`;
}

async function photo(slug, { file, alt }) {
  const input = path.join(SRC, file);
  const meta = await sharp(input).rotate().metadata();
  const widths = PHOTO_WIDTHS.filter((w) => w < meta.width);
  widths.push(Math.min(meta.width, PHOTO_WIDTHS.at(-1)));
  const unique = [...new Set(widths)].sort((a, b) => a - b);

  let total = 0;
  for (const w of unique) {
    const base = sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).flatten({ background: "#0b1413" });
    const jobs = [
      [`${slug}-${w}.avif`, base.clone().avif({ quality: 52, effort: 6, chromaSubsampling: "4:2:0" })],
      [`${slug}-${w}.webp`, base.clone().webp({ quality: 76, effort: 6, smartSubsample: true })],
    ];
    if (w <= JPEG_MAX || w === unique[0]) {
      jobs.push([`${slug}-${w}.jpg`, base.clone().jpeg({ quality: 78, mozjpeg: true, progressive: true })]);
    }
    for (const [name, pipeline] of jobs) {
      const info = await pipeline.toFile(path.join(OUT, name));
      total += info.size;
    }
  }
  const h = Math.round((meta.height / meta.width) * 1000) / 1000;
  console.log(`${slug.padEnd(24)} ${file.padEnd(22)} ${unique.join("/")}  ${kb(total)} (all sizes+formats)`);
  return { w: meta.width, h: meta.height, ratio: h, widths: unique, jpg: unique.filter((x) => x <= JPEG_MAX || x === unique[0]), alt, lqip: await lqip(input) };
}

async function graphic(slug, { file, widths }) {
  const input = path.join(SRC, file);
  const meta = await sharp(input).metadata();
  for (const w of widths) {
    const base = sharp(input).resize({ width: w, withoutEnlargement: true });
    await base.clone().webp({ quality: 85, alphaQuality: 90, effort: 6 }).toFile(path.join(OUT, `${slug}-${w}.webp`));
    await base.clone().png({ palette: true, quality: 85, effort: 10 }).toFile(path.join(OUT, `${slug}-${w}.png`));
  }
  console.log(`${slug.padEnd(24)} ${file.padEnd(22)} ${widths.join("/")}`);
  return { w: meta.width, h: meta.height, widths, graphic: true };
}

// The logo is white + blue on a charcoal background; turn the background
// transparent (luminance key) so it sits cleanly on any dark surface.
async function keyedLogo(crop, clear = () => false) {
  const { data, info } = await sharp(path.join(SRC, LOGO_SRC))
    .extract(crop)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const max = Math.max(r, g, b);
    // background is ~#1f1f1f; ramp alpha between 45 and 95 brightness
    const a = Math.max(0, Math.min(1, (max - 45) / 50));
    const px = i / 4;
    const x = crop.left + (px % info.width);
    const y = crop.top + Math.floor(px / info.width);
    data[i + 3] = clear(x, y) ? 0 : Math.round(a * 255);
  }
  return sharp(data, { raw: info });
}

async function logos() {
  const badge = await keyedLogo(LOGO_CROP);
  const badgeBuf = await badge.png().toBuffer();
  for (const w of [240, 480]) {
    await sharp(badgeBuf).resize(w).webp({ quality: 90, alphaQuality: 95 }).toFile(path.join(OUT, `logo-badge-${w}.webp`));
    await sharp(badgeBuf).resize(w).png({ palette: true }).toFile(path.join(OUT, `logo-badge-${w}.png`));
  }
  // Remove the badge-frame arrows that poke into the mark's bounding box.
  const markBuf = await (await keyedLogo(MARK_CROP, (x, y) => (x < 282 && y < 636) || x > 712 || (y >= 586 && y <= 628 && x > 636) || (y < 590 && x > 675))).png().toBuffer();
  await sharp(markBuf).resize(160).webp({ quality: 90, alphaQuality: 95 }).toFile(path.join(OUT, "logo-mark-160.webp"));
  await sharp(markBuf).resize(160).png({ palette: true }).toFile(path.join(OUT, "logo-mark-160.png"));

  // Icons: mark centred on the site's dark background.
  const BG = { r: 8, g: 17, b: 16, alpha: 1 };
  const icon = async (size, pad, file) => {
    const inner = await sharp(markBuf).resize(Math.round(size * (1 - pad * 2))).toBuffer();
    await sharp({ create: { width: size, height: size, channels: 4, background: BG } })
      .composite([{ input: inner, gravity: "centre" }])
      .png()
      .toFile(path.join(ROOT, "public", file));
  };
  await icon(32, 0.04, "favicon-32.png");
  await icon(180, 0.14, "apple-touch-icon.png");
  await icon(192, 0.14, "icon-192.png");
  await icon(512, 0.14, "icon-512.png");

  // Untouched original logo, compressed, for anyone who needs the full artwork.
  await sharp(path.join(SRC, LOGO_SRC)).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, "logo-original.jpg"));
  console.log("logo                     badge/mark/icons");
}

async function ogImage() {
  await sharp(path.join(SRC, "rides/group.jpg"))
    .rotate()
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(path.join(ROOT, "public/og-image.jpg"));
  console.log("og-image                 1200x630");
}

if (process.argv.includes("--logos")) {
  await logos();
  process.exit(0);
}

await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(path.dirname(MANIFEST), { recursive: true });

const manifest = {};
for (const [slug, cfg] of Object.entries(PHOTOS)) manifest[slug] = await photo(slug, cfg);
for (const [slug, cfg] of Object.entries(GRAPHICS)) manifest[slug] = await graphic(slug, cfg);
await logos();
await ogImage();

await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");

const files = await fs.readdir(OUT);
let sum = 0;
for (const f of files) sum += (await fs.stat(path.join(OUT, f))).size;
console.log(`\n${files.length} files in public/media, ${(sum / 1048576).toFixed(1)} MB total across every size and format`);
