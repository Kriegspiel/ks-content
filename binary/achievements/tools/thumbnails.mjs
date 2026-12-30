import fs from "node:fs"
import path from "node:path"
import sharp from "sharp"
import { file, manifest } from "./shared.mjs"

for (const entry of Object.values(manifest)) {
  const full = file("artwork/" + entry.file)
  const small = file("thumbnails/" + entry.file)
  const source = file("sources/" + entry.file.replace(".webp", ".svg"))
  fs.mkdirSync(path.dirname(full), {recursive: true})
  fs.mkdirSync(path.dirname(small), {recursive: true})
  if (fs.existsSync(source)) await sharp(source).webp({lossless: true}).toFile(full)
  await sharp(full).resize(160).webp({quality: 91, alphaQuality: 100}).toFile(small)
}
