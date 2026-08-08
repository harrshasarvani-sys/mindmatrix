import { copyFile, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "dist");
const files = ["index.html", "style.css", "script.js"];
const assets = ["mindmatrix-logo.png", "hero-video.mp4"];

await rm(outDir, { recursive: true, force: true });
await mkdir(path.join(outDir, "assets"), { recursive: true });

for (const file of files) {
  const source = path.join(root, file);
  if (!existsSync(source)) {
    throw new Error(`Missing required site file: ${file}`);
  }
  await copyFile(source, path.join(outDir, file));
}

for (const asset of assets) {
  const source = path.join(root, "assets", asset);
  if (!existsSync(source)) {
    throw new Error(`Missing required asset: assets/${asset}`);
  }
  await copyFile(source, path.join(outDir, "assets", asset));
}

console.log(`Built MindMatrix site into ${path.relative(root, outDir)}/`);
