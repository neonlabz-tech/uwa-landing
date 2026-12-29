// One-time cleanup: moves files the website no longer uses into ../mpk-old-files (nothing is deleted).
// Run in the project folder:  node cleanup.mjs
import fs from "node:fs";
import path from "node:path";

if (!fs.existsSync("package.json") || !fs.existsSync("public/images/hero/banner-desktop.webp")) {
  console.log("Please run this inside the mpk-website folder."); process.exit(1);
}
const list = {
  "components": ["Marquee.tsx", "PageBanner.tsx", "HistoryHeader.tsx", "HeroSlides.tsx", "Mandala.tsx", "Petals.tsx", "EventCard.tsx"],
  "app/gallery": ["page.tsx"], "app/meetings": ["page.tsx"],
  "public/videos": ["iyal.mp4", "isai.mp4", "naadagam.mp4", "naadagam.webm"],
  "public/fonts": ["kavivanar-latin.woff2", "kavivanar-tamil.woff2", "kavivanar-LICENSE.txt", "nckowshy.ttf", "ncmohan.ttf", "nctharshn.ttf", "nctsuna_1.ttf"],
  "public/images": ["campus.jpg", "contact-ring.webp", "contact-warrior.webp", "mandala-hero.webp", "mandala-line.webp", "ring.webp", "ring-dark.webp"],
  "public/images/bg": ["poem-paper.webp", "scroll.png"],
  "public/images/events": ["README.txt"],
  "public/images/gallery": ["gallery-1.jpg", "gallery-2.jpg", "gallery-3.jpg", "gallery-4.jpg", "gallery-5.jpg", "README.txt"],
  "public/images/malai-thendral": ["14.jpg", "15.jpg"],
  "public/images/hero": ["campus-art.webp", "dancers.webp", "hero-art.webp", "hero-banner.webp", "hero-banner-2.webp", "hero-banner-3.webp", "hero-banner-4.webp", "hero-banner-mobile.webp", "hero-banner-mobile-2.webp", "hero-banner-mobile-3.webp", "hero-bg.webp", "hero-bg-wide.webp", "performer.webp", "troupe.webp", "uwu-shadow.webp", "Trident Dance Troupe Cutout.png"],
  ".": ["yarn.lock"],
};
const old = path.resolve("..", "mpk-old-files");
let n = 0, size = 0;
for (const [dir, files] of Object.entries(list)) {
  for (const f of files) {
    const from = path.join(dir, f);
    if (!fs.existsSync(from)) continue;
    const to = path.join(old, dir, f);
    size += fs.statSync(from).size;
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
    fs.unlinkSync(from);
    n++;
  }
  if (dir !== "." && fs.existsSync(dir) && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
}
fs.unlinkSync("cleanup.mjs");
console.log(`Moved ${n} files (${(size / 1048576).toFixed(1)} MB) to ${old}`);
