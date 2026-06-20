import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const outDir = resolve(here, '../apps/web/public/hdr')
const base = 'https://ruucm.github.io/shadergradient/ui@0.0.0/assets/hdr'
const files = ['city.hdr', 'dawn.hdr', 'lobby.hdr']

await mkdir(outDir, { recursive: true })

for (const file of files) {
  const res = await fetch(`${base}/${file}`)
  if (!res.ok) {
    console.error(`✗ ${file}: ${res.status} ${res.statusText}`)
    process.exitCode = 1
    continue
  }
  const buffer = Buffer.from(await res.arrayBuffer())
  await writeFile(resolve(outDir, file), buffer)
  console.log(`✓ ${file} (${(buffer.length / 1024 / 1024).toFixed(1)} MB)`)
}
