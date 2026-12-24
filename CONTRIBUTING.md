# Contributing

Appica Country Flags is developed in-house, and we're not accepting feature pull requests at this time. That said, your input genuinely helps the project:

- **Bug reports** are very welcome — please [open an issue](https://github.com/appica-dev/appica-country-flags/issues) — a small code example that shows the problem helps us fix it much faster. Flag accuracy corrections are especially appreciated.
- **Small fixes** (typos, docs, obvious one-line bugs) are fine as PRs.
- For anything larger, **open an issue first** so we can discuss it before you invest time.

## Working on a fix or reproducing an issue locally

### Prerequisites

- Node.js >= 20
- [pnpm](https://pnpm.io) >= 9 (`npm install -g pnpm`)

### Setup and common commands

```sh
pnpm install

pnpm codegen        # generate components from the SVG assets before tests/typechecks
pnpm typecheck
pnpm test
pnpm build          # generate components, then build the package
pnpm clean:generated
pnpm clean:dist
pnpm format         # format the codebase with Prettier
pnpm pack:local     # run every release check, then pack a tarball to try in another project
```

Generated flag components are not committed. After a fresh clone, run `pnpm codegen` before `pnpm test` or `pnpm typecheck`.

### How codegen works

Flag components are generated, not hand-written. [`assets/`](./assets) holds the SVG sources in one directory per shape (`circle/`, `rounded/`), and [`scripts/codegen/`](./scripts/codegen) turns each one into `src/flags/<shape>/<code>.tsx`:

- `extractCode.ts` derives the flag code and component name from the filename. Register a new shape in its `SHAPE_SUFFIXES` first: codegen fails on a shape directory it doesn't know.
- `render.ts` writes the component file and each shape's barrel, `src/flags/<shape>/index.ts`. The dynamic components (`CountryFlagRounded`, `CountryFlagCircle`) and the `./flags/<shape>` subpath exports rely on the barrels.
- `generate.ts` runs the pipeline and fails on a malformed SVG or on 2 files with the same code.

Everything under `src/flags/` is git-ignored build output. Edit the SVG sources or the codegen scripts, never the generated files.

### Releasing

Releases are tagged `vX.Y.Z` (tags up to 1.1.0 use the older `react@X.Y.Z` form). Add the release notes to [CHANGELOG.md](./CHANGELOG.md) first: the GitHub release takes its notes from there.
