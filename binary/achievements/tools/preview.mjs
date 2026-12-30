import sharp from "sharp"
import { manifest, render } from "./shared.mjs"
import { milestones } from "../render.mjs"

const [, , filename, id] = process.argv
if (!filename) throw new Error("Usage: node tools/preview.mjs sheet.png [id]")
const marks = id ? milestones.map(n => [id, n]) : Object.keys(manifest).map(k => [k, 1])
const columns = id ? 9 : 11
const size = id ? 200 : 118
const layers = []
for (const [i, [key, level]] of marks.entries()) {
  layers.push({input: await render(key, level, size), left: i % columns * size, top: Math.floor(i / columns) * size})
}
await sharp({create: {width: columns * size, height: size * Math.ceil(marks.length / columns), channels: 4,
  background: "#edeff4"}}).composite(layers).png().toFile(filename)
