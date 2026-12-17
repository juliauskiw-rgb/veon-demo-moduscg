// Removes source photos that Astro copies to dist/_astro but the page never references
// (only the optimized AVIF/WebP/JPG variants are used). Keeps originals out of the published demo.
import fs from "node:fs";
import path from "node:path";
const dist = path.resolve("dist");
const dir = path.join(dist, "_astro");
const text = fs.readdirSync(dist, { recursive: true })
  .filter((f) => /\.(html|css|js)$/.test(f))
  .map((f) => fs.readFileSync(path.join(dist, f), "utf8")).join("\n");
let removed = 0, bytes = 0;
for (const f of fs.readdirSync(dir)) {
  if (!/\.(jpe?g|png|webp|avif)$/i.test(f) || text.includes(f)) continue;
  bytes += fs.statSync(path.join(dir, f)).size;
  fs.unlinkSync(path.join(dir, f));
  removed++;
}
console.log(`prune-originals: removed ${removed} unreferenced images (${(bytes / 1048576).toFixed(1)} MB)`);
