import fs from "node:fs"
import { render } from "./shared.mjs"

const [, , id, level, filename, size = 768] = process.argv
if (!filename) throw new Error("Usage: node tools/export.mjs knightfall 100 output.png [size]")
fs.writeFileSync(filename, await render(id, Number(level), Number(size)))
