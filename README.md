[![Appica Country Flags - React flag library](https://raw.githubusercontent.com/appica-dev/appica-country-flags/main/.github/assets/appica-country-flags.jpg)](https://appica.dev/ui/country-flags)

[![npm](https://img.shields.io/npm/v/%40appica%2Fcountry-flags-react)](https://www.npmjs.com/package/@appica/country-flags-react)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-ready-blue)](https://www.typescriptlang.org/)
[![Figma](https://img.shields.io/badge/Figma-design_file-F24E1E?logo=figma&logoColor=white)](https://www.figma.com/community/file/1657080448204231925)

An open-source React flag library: a high-fidelity collection of 262 SVG country flags in rounded and circle shapes. The SVG sources live in [`assets/`](https://github.com/appica-dev/appica-country-flags/tree/main/assets), and the components are generated from them at build time.

## Installation

```bash
npm install @appica/country-flags-react
# or
yarn add @appica/country-flags-react
# or
pnpm add @appica/country-flags-react
# or
bun add @appica/country-flags-react
```

Requires React 19 or later. ESM only.

## Usage

There are two ways to use flags: **dynamic** (code-based) and **static** (individual imports).

### Dynamic

`CountryFlagRounded` and `CountryFlagCircle` accept a `code` prop and resolve the flag at runtime. Useful when rendering flags from data. Because any code can arrive at runtime, a dynamic component bundles every flag of its shape (about 70 KB gzipped), so prefer static imports for flags known ahead of time.

```tsx
import { CountryFlagRounded, CountryFlagCircle } from '@appica/country-flags-react'

<CountryFlagRounded code="us" size={32} />
<CountryFlagCircle code="gb" size="2rem" />
```

Works with Tailwind CSS — use `size-*` to control dimensions:

```tsx
<CountryFlagRounded code="us" className="size-10" />
<CountryFlagCircle code="gb" className="size-6" />
```

### Static

Import individual flag components directly for optimal tree-shaking. Each flag is a standalone SVG component.

```tsx
import { USRounded, GBRounded, FRRounded, USCircle, GBCircle } from '@appica/country-flags-react'

<USRounded size={24} />
<GBCircle size="1.5rem" />
```

Works with Tailwind CSS — use `size-*` to control dimensions:

```tsx
<USRounded className="size-8" />
<GBCircle className="size-6" />
```

## Shapes

| Shape             | Dynamic              | Static                      |
| ----------------- | -------------------- | --------------------------- |
| Rounded rectangle | `CountryFlagRounded` | `USRounded`, `GBRounded`, … |
| Circle            | `CountryFlagCircle`  | `USCircle`, `GBCircle`, …   |

## Props

| Prop        | Type               | Default | Description                                                                                                    |
| ----------- | ------------------ | ------- | -------------------------------------------------------------------------------------------------------------- |
| `code`      | `string`           | —       | ISO country code — required for dynamic components only                                                        |
| `size`      | `string \| number` | `"1em"` | Width and height. Accepts a CSS value (`"2rem"`) or a pixel number (`32`)                                      |
| `title`     | `string`           | —       | Accessible label rendered as an SVG `<title>` element. When omitted, `aria-hidden="true"` is set automatically |
| `className` | `string`           | —       | CSS class name                                                                                                 |
| `style`     | `CSSProperties`    | —       | Inline styles                                                                                                  |

All standard SVG element props are also accepted and forwarded to the underlying `<svg>`.

## Country codes

Flags follow [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes (e.g. `us`, `gb`, `fr`). 262 flags total.

### Subnational & special flags

In addition to sovereign nations, the following regional and special flags are included:

**United Kingdom**

| Code     | Flag           |
| -------- | -------------- |
| `gb-eng` | England        |
| `gb-sct` | Scotland       |
| `gb-wls` | Wales          |
| `gb-ork` | Orkney Islands |

**Spain**

| Code    | Flag             |
| ------- | ---------------- |
| `es-pv` | Basque Country   |
| `es-ce` | Ceuta            |
| `es-ml` | Melilla          |
| `ic`    | Canary Islands   |
| `ib`    | Balearic Islands |

**Portugal**

| Code    | Flag    |
| ------- | ------- |
| `pt-20` | Azores  |
| `pt-30` | Madeira |

**France**

| Code    | Flag    |
| ------- | ------- |
| `fr-2b` | Corsica |

**Italy**

| Code    | Flag     |
| ------- | -------- |
| `it-88` | Sardinia |

**Netherlands (Caribbean)**

| Code    | Flag           |
| ------- | -------------- |
| `bq-ba` | Bonaire        |
| `bq-sa` | Saba Island    |
| `bq-se` | Sint Eustatius |

**China**

| Code    | Flag  |
| ------- | ----- |
| `cn-xz` | Tibet |

**Ecuador**

| Code   | Flag              |
| ------ | ----------------- |
| `ec-w` | Galapagos Islands |

**Other**

| Code | Flag           |
| ---- | -------------- |
| `eu` | European Union |
| `un` | United Nations |
| `xa` | Abkhazia       |
| `xk` | Kosovo         |
| `xo` | South Ossetia  |

### Static import naming

Component names use the uppercased code without hyphens followed by the shape suffix:

```tsx
// "gb-sct" → GBSCTRounded / GBSCTCircle
// "es-pv"  → ESPVRounded  / ESPVCircle
// "bq-ba"  → BQBARounded  / BQBACircle
import { GBSCTRounded, ESPVCircle } from '@appica/country-flags-react'
```

## TypeScript

Full TypeScript support is built in. The `CountryFlagProps` type is exported for use in your own components:

```ts
import type { CountryFlagProps } from '@appica/country-flags-react'

const MyFlag = (props: CountryFlagProps) => <CountryFlagRounded {...props} />
```

## Changelog

What changed in each release is in [`CHANGELOG.md`](./CHANGELOG.md), next to this file.

## Figma design file

All 262 flags in both shapes are included in the free [Appica UI Figma file](https://www.figma.com/community/file/1657080448204231925), alongside the component library — use the same flags in your designs that you render in code.

## Stay updated

Follow [@Appica_dev](https://x.com/Appica_dev) on X for release announcements, new flags, and previews of what's coming.

## Contributing

See [CONTRIBUTING.md](https://github.com/appica-dev/appica-country-flags/blob/main/CONTRIBUTING.md) for development setup and workflow.

## Design attribution

Flag designs are based on the [Country Flags](https://www.figma.com/community/file/986015950111698581) Figma Community file. A handful of flags have been redesigned to more accurately represent the original flag while remaining legible at small sizes. A new rounded shape variant has also been introduced.

## License

MIT © [Appica](https://appica.dev)

Free to use in personal and commercial projects.
