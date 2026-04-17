import sharp from 'sharp'
import { readdir, stat, rename } from 'fs/promises'
import { join, extname, basename } from 'path'

const PUBLIC = new URL('../public', import.meta.url).pathname
  .replace(/^\/([A-Z]:)/, '$1')
  .replace(/%20/g, ' ')

const TARGETS = [
  'albert-dera-ILip77SbmOE-unsplash.jpg',
  'dylan-mcleod-VRdZBLqnoMU-unsplash.jpg',
  'joey-nicotra-C9qBZ13m6aI-unsplash.jpg',
  'kelly-sikkema-HwU5H9Y6aL8-unsplash.jpg',
  'norman-hermle-MMqbhMWpqg8-unsplash.jpg',
]

const fmt = (bytes) => `${(bytes / 1024).toFixed(0)} KB`

for (const file of TARGETS) {
  const src = join(PUBLIC, file)
  const tmp = src + '.tmp.webp'
  const dest = src.replace(/\.jpg$/, '.webp')

  const before = (await stat(src)).size

  await sharp(src)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(tmp)

  const after = (await stat(tmp)).size
  const pct = Math.round((1 - after / before) * 100)

  await rename(tmp, dest)
  console.log(`✓ ${file}`)
  console.log(`  ${fmt(before)}  →  ${fmt(after)}  (−${pct}%)`)
}
