import sharp from "sharp";
import { writeFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const projects = ["project-kadadev", "project-calculator", "project-sweet-house"];
export async function optimizePublicImages(directory) {
  for (const name of projects) {
    const source = fileURLToPath(new URL(name + ".png", directory));
    const original = (await stat(source)).size;
    for (const width of [480, 960, 1440]) {
      const target = fileURLToPath(new URL(name + "-" + width + ".webp", directory));
      // Keep screenshot proportions; exact width descriptors are required by srcset.
      const info = await sharp(source).resize({ width }).webp({ quality: 80, effort: 5 }).toFile(target);
      console.log(name + "-" + width + ".webp: " + info.size + " bytes (PNG " + original + ")");
    }
  }
  // Preserve the historic favicon URL with the current artwork, not the old logo.
  const png = await sharp(fileURLToPath(new URL("icon-192.png", directory))).resize(48, 48).png().toBuffer();
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2); // ICO
  header.writeUInt16LE(1, 4); // one image
  header[6] = 48; header[7] = 48;
  header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
  await writeFile(new URL("favicon.ico", directory), Buffer.concat([header, png]));
}
