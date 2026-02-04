#!/usr/bin/env node
/**
 * Generates PWA icon placeholders (192x192 and 512x512)
 * Run: npm run generate-icons
 * Requires: npm install -D sharp
 */
import { writeFileSync, mkdirSync, existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");

async function generateIcons() {
  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    console.log("sharp not found. Run: npm install -D sharp");
    console.log("Or add icon-192x192.png and icon-512x512.png manually to public/");
    process.exit(1);
  }

  if (!existsSync(publicDir)) mkdirSync(publicDir, { recursive: true });

  const sizes = [192, 512];
  for (const size of sizes) {
    const svg = `
      <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#6366f1"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" 
              font-family="system-ui,sans-serif" font-size="${size / 4}" font-weight="bold" fill="white">L</text>
      </svg>
    `;
    await sharp(Buffer.from(svg))
      .png()
      .toFile(join(publicDir, `icon-${size}x${size}.png`));
  }
  console.log("PWA icons generated successfully.");
}

generateIcons().catch(console.error);
