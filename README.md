# Apple Design

Universal React + TypeScript components for phone, tablet and desktop.
One component, one parameter set on every form. Form differences are
handled inside the component, never by separate mobile and desktop entries.

## Install

```bash
npm install @liusize1993/apple-design
```

```tsx
import { AppShell, Sidebar, TabBar, Drawer, Table } from "@liusize1993/apple-design";
import "@liusize1993/apple-design/style.css";
```

The same JSX runs on phone and desktop:

```tsx
<Drawer open={open} onClose={close} title="板块详情">
  ...
</Drawer>
```

On a phone the drawer is a bottom sheet with handle and swipe-down close.
On desktop it is a right panel with mask, Esc and close button.

## Font

The `--ad-font` stack is SF Pro and PingFang SC first, so Apple devices
use their native fonts. Android and Windows have neither and would fall
back to their system sans, which looks nothing like Apple. The demo
loads MiSans from CDN, free for commercial use, subsetted woff2 with
unicode-range slices, so browsers download only the slices a page uses:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/misans@5.0.0/lib/Normal/MiSans-Regular.min.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/misans@5.0.0/lib/Normal/MiSans-Medium.min.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/misans@5.0.0/lib/Normal/MiSans-Demibold.min.css" />
```

The library itself does not bundle font files. `style.css` only names
the font family. Apps that should look Apple-like on non-Apple
platforms import the weights they use:

```bash
npm install misans
```

```tsx
import "misans/lib/Normal/MiSans-Regular.min.css";  /* 400 */
import "misans/lib/Normal/MiSans-Medium.min.css";   /* 500 */
import "misans/lib/Normal/MiSans-Demibold.min.css"; /* 600 */
```

Apple devices still render SF/PingFang because they come first in the
stack. The MiSans slices are only downloaded where the font is used.

## Design spec

iOS 26 Liquid Glass on the floating layer only: tab bar, toolbar,
sidebar, drawer, dialog, menu, popover and toast. Glass is about
25 percent white with blur 28 and saturation 180 percent, refraction
highlight on the edge only. Content is solid systemBackground with
secondarySystemBackground grouping and hairlines, no card shadow.
Search is a solid secondary fill capsule, segmented is a grey track
with a white capsule thumb, table first column stays frozen with a
solid background. Semantic label tiers, up and down text, fill and
strong tiers, white-labelled buttons in deep blue, amber for warning
only, text contrast at least 4.5 to 1. Light by default, dark reserved
through tokens.

## Changelog

0.2.0: Liquid Glass spec pass across library and demo. No component
names or props changed.

## Components

40 components so far, all with plain names and no prefix.

- Shell and overlay: `AppShell`, `Sidebar`, `TabBar`, `Toolbar`,
  `Drawer`, `Dialog`
- Data and controls: `Table`, `Menu`, `Select`, `NumberInput`,
  `Tooltip`, `Popover`
- Market and decision: `PriceText`, `PercentText`, `AmountText`,
  `Sparkline`, `SignalBadge`, `YangGauge`, `FingerMark`, `PositionBar`,
  `RiskBanner`, `ProbabilityCard`
- Foundation: `Button`, `Card`, `List`, `Segmented`, `Tabs`,
  `SearchField`, `Input`, `Toggle`, `Checkbox`, `Tag`, `Badge`,
  `Avatar`, `Progress`, `Skeleton`, `EmptyState`, `Loading`, `Toast`,
  `Alert`

## 入参规范

- Parameter names in lower camelCase. One function, one name, every form.
- Boolean state props use state words: `open`, `disabled`, `selected`, `loading`.
- Value is always `value`, default value is always `defaultValue`.
  Controlled and uncontrolled usage are both supported.
- `size` is only `sm | md | lg`.
- `variant` is only `primary | secondary | plain | destructive`.
- `tone` is only `neutral | up | down | warning | danger`.
- Required props are marked in the type comments. Every other prop has a
  documented default.
- Content slots are `children`, `header`, `footer`, `actions`.
- No platform names in props. Field importance uses `priority`:
  `primary | secondary | detail`.

## 出参规范

- Events are `on` plus action: `onClick`, `onClose`, `onChange`,
  `onSelect`, `onSortChange`, `onRowClick`.
- Simple events return the value directly. Complex events return one
  object with documented fields, for example `onSortChange` returns
  `key` and `direction`.
- Close events return a reason: `mask | escape | button | swipe`.
- Components never mutate external data. They notify through outputs and
  the page owns the data.
- Async failure pattern: `loading` input plus `onRetry` output.

## 设计规范

- Semantic tokens only, no hard-coded colors in components.
  Light appearance is default. Dark values are reserved in tokens, so
  enabling dark later needs a `data-theme` switch, not component changes.
- Red up, green down, the A-share convention, always with a sign.
  Color is never the only information carrier.
- Liquid Glass only on floating layers: navigation, toolbar, drawer,
  dialog, menu, popover. Content cards stay solid.
- Mobile touch targets at least 44px. Desktop hover and keyboard focus.
- Layout form resolves from container width at runtime. No build-time
  mobile or desktop flag. Root override: `<AppShell form="auto">` with
  `auto | compact | regular`.
- Reduced motion and reduced transparency are respected.

## Boundary

Basic components are public. Algorithms stay on the private backend.
Components only render values passed in. No formulas, thresholds,
holdings or secrets belong in this library or in a frontend bundle.

## Develop

```bash
npm install
npm run dev          # demo site
npm run typecheck
npm run build        # demo site to dist, for GitHub Pages
npm run build:lib    # library to dist-lib with type declarations
```

## GitHub Pages

Push to `main`. The workflow in `.github/workflows/pages.yml` installs,
builds the demo site and deploys `dist` to GitHub Pages. Vite uses a
relative base, so the project site path works without configuration.
In the repository settings, set Pages source to GitHub Actions.

## License

MIT. This project is not affiliated with Apple Inc. Apple, iPhone, iPad
and Mac are trademarks of Apple Inc. The design follows public human
interface guidelines; no Apple assets, icons or copy are included.
