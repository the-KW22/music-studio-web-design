import ffmpegStatic from 'ffmpeg-static'
import { createRequire } from 'module'
import { stat } from 'fs/promises'
import { join } from 'path'

const require = createRequire(import.meta.url)
const ffmpeg = require('fluent-ffmpeg')
ffmpeg.setFfmpegPath(ffmpegStatic)

const PUBLIC = 'd:/AI Website Creation/Testing/public'
const INPUT  = 'hf_20260416_070437_6965b04d-783c-4530-85a9-6f4c6bccbf2f.mp4'
const OUTPUT = 'hero.mp4'

const src  = join(PUBLIC, INPUT)
const dest = join(PUBLIC, OUTPUT)

const fmt = (b) => `${(b / 1024 / 1024).toFixed(1)} MB`

const before = (await stat(src)).size
console.log(`Input:  ${INPUT}`)
console.log(`Before: ${fmt(before)}`)
console.log('Compressing…')

await new Promise((resolve, reject) => {
  ffmpeg(src)
    .videoCodec('libx264')
    .audioCodec('aac')
    .outputOptions([
      '-crf 30',           // quality (18=lossless, 28=good, 35=acceptable)
      '-preset fast',
      '-vf scale=1280:-2', // downscale to 1280px wide
      '-movflags +faststart', // move metadata to front for faster web streaming
      '-an',               // strip audio (hero video is muted)
    ])
    .on('progress', (p) => {
      if (p.percent) process.stdout.write(`\r  ${Math.round(p.percent)}%`)
    })
    .on('end', resolve)
    .on('error', reject)
    .save(dest)
})

const after = (await stat(dest)).size
const pct   = Math.round((1 - after / before) * 100)
console.log(`\nAfter:  ${fmt(after)}  (−${pct}%)`)
console.log(`Saved → ${OUTPUT}`)
