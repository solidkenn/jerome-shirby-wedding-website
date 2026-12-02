/**
 * Builds compressed JPEGs for the film strip and gallery grid from public/gallery/*.jpg.
 * Run: npm run generate:gallery
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(root, 'public', 'gallery')
const stripDir = path.join(srcDir, 'strip')
const thumbDir = path.join(srcDir, 'thumbs')

const STRIP_MAX = 420
const THUMB_MAX = 960
const JPEG_QUALITY = 74

function isSourceJpg(name) {
  return (
    name.toLowerCase().endsWith('.jpg') &&
    !name.startsWith('js-') &&
    name !== 'strip' &&
    name !== 'thumbs'
  )
}

async function writeVariant(inputPath, outPath, maxEdge) {
  await sharp(inputPath)
    .rotate()
    .resize(maxEdge, maxEdge, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
    .toFile(outPath)
  const kb = Math.round(fs.statSync(outPath).size / 1024)
  return kb
}

async function main() {
  for (const dir of [stripDir, thumbDir]) {
    fs.mkdirSync(dir, { recursive: true })
  }

  const files = fs.readdirSync(srcDir).filter(isSourceJpg)
  let stripTotal = 0
  let thumbTotal = 0

  for (const file of files) {
    const input = path.join(srcDir, file)
    const stripKb = await writeVariant(input, path.join(stripDir, file), STRIP_MAX)
    const thumbKb = await writeVariant(input, path.join(thumbDir, file), THUMB_MAX)
    stripTotal += stripKb
    thumbTotal += thumbKb
    console.log(`${file}: strip ${stripKb} KB, thumb ${thumbKb} KB`)
  }

  console.log(`Done ${files.length} files — strip ~${Math.round(stripTotal / 1024)} MB, thumbs ~${Math.round(thumbTotal / 1024)} MB`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})