import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");

const requiredFiles = [
  "index.html",
  "404.html",
  "robots.txt",
  "styles.css",
  "app.js",
];

const requiredDirs = ["assets"];

// Verify exact case-sensitive entries on disk (works even on case-insensitive Windows)
const rootEntries = new Set(fs.readdirSync(rootDir));

for (const file of requiredFiles) {
  if (!rootEntries.has(file)) {
    throw new Error(`Missing required file with exact case: ${file}`);
  }
}

for (const dir of requiredDirs) {
  if (!rootEntries.has(dir)) {
    throw new Error(`Missing required directory with exact case: ${dir}`);
  }
}

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const file of requiredFiles) {
  fs.copyFileSync(path.join(rootDir, file), path.join(distDir, file));
}

for (const dir of requiredDirs) {
  fs.cpSync(path.join(rootDir, dir), path.join(distDir, dir), {
    recursive: true,
  });
}

console.log("Build complete: dist/ ready for Netlify publish.");
