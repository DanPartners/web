import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

// The logo masters must stay byte-identical to the brand originals.
const sums = join(root, 'brand/logo/SHA256SUMS')
for (const line of readFileSync(sums, 'utf8').trim().split('\n')) {
  const [hash, name] = line.split(/\s+/)
  const got = createHash('sha256').update(readFileSync(join(root, 'brand/logo', name))).digest('hex')
  if (got !== hash) {
    console.error(`brand/logo/${name} differs from the master (SHA256SUMS). Restore it; never edit logo files.`)
    process.exit(1)
  }
}

await build({
  entryPoints: [join(root, 'src/preview.tsx')],
  outdir: join(root, 'dist'),
  bundle: true,
  format: 'iife',
  jsx: 'automatic',
  loader: { '.svg': 'text', '.ttf': 'file', '.woff2': 'file' },
  assetNames: 'assets/[name]',
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'warning',
})
console.log('built dist/preview.js')
