import assert from "node:assert/strict"
import fs from "node:fs"
import test from "node:test"
import sharp from "sharp"
import { badge, milestones } from "../render.mjs"
import { file, manifest, render } from "./shared.mjs"

test("Each achievement has its own transparent Vanishing illustration and thumbnail", async () => {
  const ids = Object.keys(manifest)
  assert.equal(ids.length, 101)
  const catalogue = process.env.KS_BADGE_CATALOGUE
  if (catalogue) {
    const keys = Object.values(JSON.parse(fs.readFileSync(catalogue, "utf8"))).map(item => item.id)
    assert.deepEqual(ids.sort(), keys.sort())
  }
  const originals = new Set()
  for (const id of ids) {
    const {file: name, hue} = manifest[id]
    assert.match(name, /^[a-z-]+\/[a-z0-9-]+\.webp$/)
    assert.equal(name.split("/")[1], id + ".webp")
    assert.match(hue, /^#[a-f0-9]{6}$/)
    for (const size of [160, 768]) {
      const data = fs.readFileSync(file(badge(manifest, id, 1, size).art))
      const meta = await sharp(data).metadata()
      assert.equal(meta.width, size)
      assert.equal(meta.height, size)
      assert.equal(meta.format, "webp")
      assert.equal(meta.hasAlpha, true)
      assert.equal((await sharp(data).extract({left: 0, top: 0, width: 1, height: 1}).raw().toBuffer())[3], 0)
      if (size === 768) originals.add(data.toString("base64"))
    }
  }
  assert.equal(originals.size, ids.length)
})

test("Milestones include both sides of each threshold, white laurels and uncapped numerals", async () => {
  const mark = n => badge(manifest, "knightfall", n)
  for (const [i, n] of milestones.entries()) {
    assert.equal(mark(n).tier, n)
    if (i) assert.equal(mark(n - 1).tier, milestones[i - 1])
    assert.equal(mark(n + 1).tier, n)
    const first = await render("knightfall", n, 192)
    assert.deepEqual(first, await render("knightfall", n, 192))
  }
  assert.equal(mark(1).overlay, null)
  assert.equal(mark(12345678).digits.length, 8)
  assert.match(fs.readFileSync(file(mark(100).overlay), "utf8"), /fill="#fff1d5"/)
  for (const n of [250,500,1000]) {
    const text = fs.readFileSync(file(mark(n).overlay), "utf8")
    assert.match(text, /M334 800/)
    assert.match(text, /stroke="url\(#ks-percent-detail-/)
  }
  assert.throws(() => mark(0))
  assert.throws(() => badge(manifest, "__proto__", 1))
  await assert.rejects(render("knightfall", 1, 0))
})
