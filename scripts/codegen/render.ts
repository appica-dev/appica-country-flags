import type { FlagRecord } from './generate.js'

/** One component file per flag. */
export function renderFlagFile(record: FlagRecord): string {
  const { componentName, code, innerSvg } = record
  return (
    `import { createCountryFlag } from "../../createCountryFlag.js";\n` +
    `const ${componentName} = createCountryFlag(${JSON.stringify(code)}, ${JSON.stringify(innerSvg)});\n` +
    `export default ${componentName};\n`
  )
}

/** The `index.ts` of a shape, re-exporting its flags by component name. */
export function renderShapeBarrel(records: FlagRecord[]): string {
  return (
    records
      .map((record) => `export { default as ${record.componentName} } from "./${record.code}.js";`)
      .sort()
      .join('\n') + '\n'
  )
}
