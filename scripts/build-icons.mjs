import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

// A single, unchanged master supplies Next's metadata routes, legacy bookmarks
// and the two sizes declared in the web app manifest. Never resize a derivative.
const master = await readFile(new URL("./assets/tpkele-icon.png", import.meta.url));
const targets = new Map([
  [48, ["src/app/icon.png", "public/favicon.png"]],
  [180, ["src/app/apple-icon.png", "public/apple-icon.png"]],
  [192, ["public/icon-192.png"]],
  [512, ["public/icon-512.png"]],
]);

for (const [size, files] of targets) {
  const png = await sharp(master).resize(size, size, { fit: "contain" })
    .png({ compressionLevel: 9, palette: true, colours: 256 }).toBuffer();
  for (const file of files) {
    const path = new URL("../" + file, import.meta.url);
    const existing = await readFile(path).catch(error => {
      if (error.code !== "ENOENT") throw error;
    });
    if (!png.equals(existing ?? Buffer.alloc(0))) await writeFile(path, png);
    console.log(file, size + "px", png.length, "bytes");
  }
}
