import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { generateFlags } from './generate.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

generateFlags({ assetsDir: join(ROOT, 'assets'), outDir: join(ROOT, 'src', 'flags') }).catch((err) => {
  console.error(err instanceof Error ? err.message : err)
  process.exit(1)
})
