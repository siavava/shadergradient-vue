import { readFileSync } from 'node:fs'
import { execFileSync, execSync } from 'node:child_process'
import { resolve } from 'node:path'

const dir = process.argv[2]
if (!dir) {
  console.error('usage: bun run scripts/publish-if-new.mjs <package-dir>')
  process.exit(1)
}

const pkg = JSON.parse(readFileSync(resolve(dir, 'package.json'), 'utf8'))
const spec = `${pkg.name}@${pkg.version}`

let alreadyPublished = false
try {
  execFileSync('npm', ['view', spec, 'version'], { stdio: 'ignore' })
  alreadyPublished = true
} catch {
  alreadyPublished = false
}

if (alreadyPublished) {
  console.log(`✓ ${spec} is already on npm — skipping`)
} else {
  console.log(`→ publishing ${spec}`)
  execSync('bun publish --access public', { cwd: dir, stdio: 'inherit' })
}
