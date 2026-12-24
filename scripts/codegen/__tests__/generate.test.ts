import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, it, expect } from 'vitest'
import { generateFlags } from '../generate'

const FLAG_BODY = '<path fill="#f00" d="M0 0h40v40H0z"/>'

function svg(body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">${body}</svg>`
}

interface Fixture {
  root: string
  outDir: string
  assetsDir: string
}

/** Creates tmp/<shape>/<file>.svg trees: svgs[shape][filename] = svg source string. */
async function makeFixture(svgs: Record<string, Record<string, string>>): Promise<Fixture> {
  const root = await mkdtemp(join(tmpdir(), 'appica-codegen-'))
  const outDir = join(root, 'flags')
  const assetsDir = join(root, 'assets')
  for (const [shape, files] of Object.entries(svgs)) {
    const dir = join(assetsDir, shape)
    await mkdir(dir, { recursive: true })
    for (const [file, source] of Object.entries(files)) {
      await writeFile(join(dir, file), source, 'utf-8')
    }
  }
  return { root, outDir, assetsDir }
}

describe('generateFlags', () => {
  it('writes one component per SVG plus a shape barrel, and wipes stale output', async () => {
    const fixture = await makeFixture({
      circle: { 'us.svg': svg(FLAG_BODY), 'gb-sct.svg': svg(FLAG_BODY) },
      rounded: { 'us.svg': svg(FLAG_BODY) },
    })
    const { outDir } = fixture
    try {
      await mkdir(outDir, { recursive: true })
      await writeFile(join(outDir, 'stale.tsx'), 'stale', 'utf-8')

      await generateFlags(fixture)

      await expect(readFile(join(outDir, 'circle', 'us.tsx'), 'utf-8')).resolves.toContain('export default USCircle;')
      await expect(readFile(join(outDir, 'circle', 'gb-sct.tsx'), 'utf-8')).resolves.toContain(
        'export default GBSCTCircle;',
      )
      await expect(readFile(join(outDir, 'rounded', 'us.tsx'), 'utf-8')).resolves.toContain('export default USRounded;')
      await expect(readFile(join(outDir, 'circle', 'index.ts'), 'utf-8')).resolves.toBe(
        'export { default as GBSCTCircle } from "./gb-sct.js";\nexport { default as USCircle } from "./us.js";\n',
      )
      await expect(readFile(join(outDir, 'rounded', 'index.ts'), 'utf-8')).resolves.toBe(
        'export { default as USRounded } from "./us.js";\n',
      )
      await expect(readFile(join(outDir, 'stale.tsx'), 'utf-8')).rejects.toThrow()
    } finally {
      await rm(fixture.root, { recursive: true, force: true })
    }
  })

  it('derives the code and component name from a descriptive filename', async () => {
    const fixture = await makeFixture({
      circle: { 'maldives-mv.svg': svg('<path d="M0 0h40v40H0z"/>') },
    })
    try {
      await generateFlags(fixture)
      await expect(readFile(join(fixture.outDir, 'circle', 'mv.tsx'), 'utf-8')).resolves.toBe(
        'import { createCountryFlag } from "../../createCountryFlag.js";\n' +
          'const MVCircle = createCountryFlag("mv", "<path d=\\"M0 0h40v40H0z\\"/>");\n' +
          'export default MVCircle;\n',
      )
    } finally {
      await rm(fixture.root, { recursive: true, force: true })
    }
  })

  it('rejects a shape containing a malformed SVG, naming the shape and file', async () => {
    const fixture = await makeFixture({
      circle: { 'broken.svg': 'not an svg at all' },
    })
    try {
      await expect(generateFlags(fixture)).rejects.toThrow('Failed to process flags in "circle"')
      await expect(generateFlags(fixture)).rejects.toThrow('circle/broken.svg: Source <svg> element is malformed.')
    } finally {
      await rm(fixture.root, { recursive: true, force: true })
    }
  })

  it('rejects two files in one shape that map to the same code', async () => {
    const fixture = await makeFixture({
      circle: { 'us.svg': svg(FLAG_BODY), 'united-states-us.svg': svg(FLAG_BODY) },
    })
    try {
      await expect(generateFlags(fixture)).rejects.toThrow('duplicate code "us"')
    } finally {
      await rm(fixture.root, { recursive: true, force: true })
    }
  })

  it('rejects an unknown shape directory', async () => {
    const fixture = await makeFixture({
      square: { 'us.svg': svg(FLAG_BODY) },
    })
    try {
      await expect(generateFlags(fixture)).rejects.toThrow('Unknown shape directory "square"')
    } finally {
      await rm(fixture.root, { recursive: true, force: true })
    }
  })
})
