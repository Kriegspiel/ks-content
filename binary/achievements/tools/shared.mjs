import fs from "node:fs"
import { fileURLToPath } from "node:url"
import sharp from "sharp"
import { badge } from "../render.mjs"

export const file = name => fileURLToPath(new URL("../" + name, import.meta.url))
export const manifest = JSON.parse(fs.readFileSync(file("manifest.json"), "utf8"))

export async function render(id, level, size = 768) {
  if (!Number.isInteger(size) || size < 32 || size > 4096) throw new RangeError("Size must be 32–4096")
  const mark = badge(manifest, id, level, size)
  const pad = Math.round(size * 42 / 1084)
  const face = await sharp(file(mark.art)).resize(size - pad * 2).png().toBuffer()
  const layers = [{ input: face, top: pad, left: pad }]
  if (mark.overlay) layers.push({input: await sharp(file(mark.overlay), { density: 192 }).resize(size).png().toBuffer()})
  const paths = mark.digits.map(({ x, d }) => '<path transform="translate(' + x + ')" d="' + d + '"/>').join("")
  const label = '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size +
    '" viewBox="0 0 1000 1000"><g fill="none" stroke="#fff1d5" stroke-width="14" stroke-linecap="round" ' +
    'stroke-linejoin="round" transform="' + mark.transform + '">' + paths + '</g></svg>'
  layers.push({input: Buffer.from(label)})
  return sharp({create: {width: size, height: size, channels: 4, background: "#00000000"}})
    .composite(layers).png().toBuffer()
}
