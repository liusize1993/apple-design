# Apple Design

React 19 + TypeScript components rebuilt from Apple's official
Design Resources: the iOS/iPadOS 27 UI Kit for phone and tablet,
the macOS 27 UI Kit for desktop. Colors, type scale, dimensions
and component sizes are read from those Figma kits, not guessed.

One component set, one parameter set. The same JSX adapts to
phone, tablet and desktop widths: floating tab bar and bottom
sheet on phone, centered sheet and width-limited list on tablet,
sidebar, toolbar, window and table forms on desktop.

## Install

Requires React 19 and React DOM 19.

```bash
npm install @liusize1993/apple-design
```

Import the stylesheet once, then use the components:

```tsx
import { useState } from "react";
import { Button, List, ListSection, ListRow, Toggle } from "@liusize1993/apple-design";
import "@liusize1993/apple-design/style.css";

export function Settings() {
  const [wifi, setWifi] = useState(true);
  return (
    <List>
      <ListSection header="连接" footer="无线局域网开启时自动加入已知网络">
        <ListRow
          title="无线局域网"
          trailing={<Toggle checked={wifi} onChange={setWifi} />}
        />
        <ListRow title="通用" accessory="chevron" onClick={() => {}} />
        <ListRow title="立即备份" variant="button" onClick={() => {}} />
      </ListSection>
      <Button variant="gray" onClick={() => {}}>添加</Button>
    </List>
  );
}
```

## Components

Controls: `Button`, `Toggle`, `SegmentedControl`, `Slider`,
`Stepper`, `PageControl`, `ProgressIndicator`, `Picker`,
`PopUpButton`, `Checkbox`, `Radio`, `ComboBox`, `ColorPicker`,
`DateTimePicker`, `Keyboard`.

Layout and lists: `Layout`, `List`, `ListSection`, `ListRow`, `TextField`,
`SearchField`, `Table`.

Overlays: `Alert`, `ActionSheet`, `Sheet`, `Menu`, `Popover`,
`Notification`, `ActivityView`, `EmptyState`.

Navigation and chrome: `TabBar`, `Toolbar`, `NavigationBar`,
`Sidebar`, `Window`, `FaceID`, `ProductBezel`.

Every component exports its props type, for example `ButtonProps`
and `ListRowProps`. Component names carry no prefix.

## Appearance

Light by default. Dark values from the kits are in the token
layer; opt in with `data-ad-appearance="dark"`, or
`data-ad-appearance="auto"` to follow the system.

The font stack puts SF Pro first, so Apple devices render
natively. On Android and Windows it falls to MiSans, loaded as
an online font from Xiaomi's official CDN
(cdn-font.hyperos.mi.com), then PingFang SC. The library
bundles no font files. MiSans is a font by Xiaomi; it is
loaded from Xiaomi's CDN at runtime and is not redistributed
in this package.

## Form factor

iOS metrics are the default at every viewport width. macOS sizing
applies only under an explicit `data-ad-form-factor="macos"`
wrapper (put it on `<html>`/`<body>` for portalled overlays), never
from viewport or container width alone — a desktop browser showing
an iOS surface keeps the 50px large button, not the macOS 28px.
`Sheet` accepts `container` (portal into an element, e.g. a phone
frame) and `presentation="sheet"` (always the iOS bottom sheet).

## Versioning

The package version follows the Apple design generation:
27.0.0 targets iOS/iPadOS 27 and macOS 27. Patch releases use
27.0.1, minor releases use 27.1.0, and the next Apple generation
will use 28.0.0.

## Changelog

27.0.19: Showcase demo content now uses Apple kit example text
throughout (Sheet, Lists, Tab Bar, Sidebar, Menu, Activity View
and every other section); no product/task copy left in the demo.
Button now matches the kit Buttons page exactly: the `tinted`
variant is removed (the kit has only Bordered, Bordered Prominent,
Borderless, Glass and Glass Prominent — use `gray` for Bordered),
the Buttons showcase shows Play specimens in Small/Medium/Large,
symbol, symbol+text, disabled and destructive rows plus Glass
Label specimens, and the symbol frame is the kit 15x18 (13x18 at
Small). Destructive Bordered is red text on red 14%. Sheet now matches
the kit Sheets page: 44x44 leading/trailing toolbar circle
actions (gray close, blue primary) in the 70pt top toolbar,
overlay black 20% light / 48% dark, an Inspector detent (460
high, inset 8, radius 34, white 70% glass), and the showcase
sheet carries no invented footer. TabBar now matches the kit
Tab Bars page: Label specimens with and without the separate
search circle in the showcase section, capsule-to-search gap 8,
symbol glyph 25 in the 54x28 frame, search symbol 20, and the
small regular glass recipe instead of a near-opaque white fill.
Toggle animation now follows the iOS sequence: press expands the
knob to the 58x38 transparent glass knob (kit pressed knob has no
fill, track shows through), it stays expanded through the spring
slide and shrinks back on settle; dragging follows the finger and
snaps past the midpoint. The showcase page keeps state inside
each section component (memoized), so interacting with one
control re-renders only that section instead of the whole page.
The library now ships a data layer (`useResource`,
`mutateResource`, `setResourceData`, `invalidateResource`) that
simulates Server Components style partial updates inside spaces:
one cached copy per key, concurrent requests deduped, updates
notify only subscribed components, optimistic mutations roll
back on failure, background refetch keeps old data on screen.
Sheet showcase content is a plain list on the sheet's own white
background; the kit sheet adds no extra content background, so
no grouped gray layer inside it. The sheet toolbar is a fixed
70 high with the title and circle actions inside it; content
scrolls below with a 16 margin, hairlines appear at the scroll
edges, and the footer stays pinned with its own margin. Sheet
shows the gray close circle by default; pass leadingAction to
replace it or showCloseButton={false} to hide it. Toggle
animation follows Konsta UI: 300ms, pressed knob scales 1.4
and goes transparent glass.

27.0.18: New `ColorPicker`, `DateTimePicker`, `FaceID`, `Keyboard`
and `ProductBezel` components, completing the kit page list — the
showcase has no missing-component placeholders left. ProductBezel
draws the iPhone frame in CSS at the kit Product Bezels proportions
(450x920 frame around the 402x874 screen; the kit component is a
bitmap and no Apple assets are bundled, so corner radii, metal
gradients, side buttons and the Dynamic Island are approximations).
Showcase specimens now use the kit example text: Buttons Label/Play,
Empty States VIP / No Reminders / No Notes, Notification App Name /
Notification Content / now, Lists Header/Footer/Title/Subtitle/
Detail rows with stepper, toggles, slider and action rows, and the
Alert specimen title/message. No solid-red button in the showcase;
destructive stays red text on a tinted capsule.

27.0.17: ActionSheet exactly to the kit Action Sheets/Light master —
title/message left-aligned (17 semibold / 15 regular black 68%),
destructive is red text on the gray capsule (was red fill), card
radius 34, padding 14, capsule rows 48 high with 10 gaps, responsive
width 16 side margins capped 370. Showcase demo replicates the kit
specimen (Action 1 destructive through Action 7).

27.0.16: Notification re-measured against the kit System page —
370 wide at 16 side margins (was 386), 62.333 high, fill #f8f8f8
at 12% with glass blur 3 / saturation 100% (was the gray regular
glass), radius 22, icon 38.333 at 14/12, text 15 with gray-60%
time. Showcase System section renamed Notification. New `Layout`
component — outermost page wrapper from the
kit's Layout Guides: safe-area insets plus 16px side margins, 20px
top / 32px bottom padding, responsive centered max width (readable
672 by default, `maxWidth` to override, `fullHeight={false}` when
embedded). It is a size container, and a grouped List inside no
longer stacks its own 16px section margin on the page margin.

27.0.15: ActionSheet presented width is responsive — 16px side margins
on phones, capped at 370 (402 screen minus margins) instead of the
260 specimen width; rows stay full-width inside the 14 padding at 48
high. Menu width clamps to viewport minus 16 with fluid items; Alert
already narrowed via min(300px, 100%).

27.0.14: Glass surfaces (TabBar, Toolbar, glass/tinted buttons, Menu,
Popover, Alert, ActionSheet, Notification, NavigationBar controls,
Sheet edge) adopt Konsta UI 5.6.0's light-glass recipe, adapted under
its MIT license: white 75% surface where appropriate, backdrop blur,
and layered inset shadows for edge highlight and thickness (dark
variant included). Sheet keeps its opaque kit surface. Still no true
refraction/distortion pipeline.

27.0.13: Doubao findings verified against the iOS 27 Sketch kit JSON.
Fixed: tinted/neutral glass recipes (blur 6), TextField default
underline style, ActionSheet 260 single card incl. cancel, list
separator 1px black 12% with 16 tail inset (row Stack bottom border
exists in kit; earlier "no separator layer" claim corrected), sheet
white surface / 62 top inset / 50px 18% shadow, popover 56x13
cartouche arrow + 100px 30% shadow, bottom toolbar 56 with 48 glass
buttons, EmptyState 22/22 muted text + 330x52 CTA, sidebar selected
radius 22, menu item 210 / line-height 20, alert buttons 132,
compare tab bar container-width fix, demo tab counts within kit
limits, Colors dark/gray swatches. Liquid Glass refraction
(distortion/depth in kit) remains approximated with backdrop
blur/saturation in CSS; no browser distortion pipeline is shipped.
Indigo light #6155f5 verified correct (dark is #6d7cff).

27.0.12: macOS metrics are scoped to
`data-ad-form-factor="macos"` instead of viewport/container width,
so iOS large buttons stay 50px/17px and iOS sheets keep their top
radius on desktop. Sheet gains `container` and
`presentation="sheet"` for in-frame iOS presentation. Compare page
rebuilt: left column is an independent spec fixture rendered from
measured kit values (not library components), frames lock to
390px, and the diff table is computed at runtime from the live DOM
with PASS/FAIL deltas. Separator inset re-measured: the iOS 27
Sketch kit has no separator/divider layer and row masters have no
border, so the earlier "kit reading 20" is withdrawn; 16 remains
as an explicit Konsta/Framework7/Ionic consensus choice, labelled
as a waiver on the compare and design pages.

27.0.11: ListRow content column flexes to the available width and
the value is a natural-width trailing label capped at 62%, instead
of capping title+subtitle at 40% whenever a value exists, which
squeezed task rows into a narrow left column.

27.0.10: Values the Apple kit does not specify, checked against
Konsta UI 5.6.0, Framework7 9.4.0 and Ionic 9.1.2 iOS mode:
list section header is 17 semibold (was 13 footnote), separator
inset 16 aligned with row padding (was 20), sheet footer padding
16 on all sides plus safe area with a 16 gap between side-by-side
actions.

27.0.9: Sheet/List margins verified against the Apple iOS 27
Sketch kit: grouped list card inset 16 (370-wide content on a
402 frame, was 20), section header/footer text inset 16, section
gap 20 (was 28), sheet grabber at y=5 and title at y=27 inside
the 70-high sheet toolbar.

27.0.8: Sheet uses one 16px inset grid for title, list card and
footer, footer stays inside the sheet surface above the safe area,
sheet title is 17 semibold even for nested heading elements, and
long ListRow values wrap balanced without an orphan character.

27.0.7: MiSans online font from Xiaomi's official CDN for
Android/Windows, where SF and PingFang are unavailable; font
stack is now SF, MiSans, PingFang SC.

27.0.6: List long text wraps instead of truncating; Sheet is
viewport-safe with a fixed footer.

27.0.5: Menu geometry fixes from overlay screenshot comparison
against the Sketch kits: iOS menu item height is 42 (was 44),
macOS menu card width defaults to 244 (was 250).

27.0.4: no functional changes. Validation release for npm
Trusted Publisher (OIDC) publishing from GitHub Actions.

27.0.3: calibration pass from the Sketch editions of the Apple
iOS/iPadOS 27 and macOS 27 UI Kits, completing the values that
were locked in Figma (alert/action sheet/menu radii, tab bar
capsule, toggle knob, list card, placeholder color, Materials
and Liquid Glass fills and blur, macOS size tiers and emphasized
weights). Alert width is 300, matching the component in both kits.

27.0.2: calibration pass from unlocked-layer readings of the
iOS/iPadOS 27 and macOS 27 kits (button small label, segmented
label and padding, list separator inset, radio dot, checkbox
radius and checkmark, combo box button and menu, window, menu
and popover shadows, toolbar height, table header, search field
capsule, notification and dialog spacing).

27.0.1: calibration pass from further iOS/iPadOS 27 and macOS 27
kit readings (progress, sheet grabber, button label, tab bar,
window, sidebar, notification, menu, table and desktop tokens),
plus new `Checkbox`, `Radio` and `ComboBox` components.

27.0.0: ground-up rebuild. All previous components were removed
and rebuilt 1:1 from the Figma iOS/iPadOS 27 and macOS 27 UI
Kits, React 19 only. This is a breaking release: names and props
from 0.2.0 do not carry over.

0.2.0: Liquid Glass spec pass on the previous component set.

## Develop

```bash
npm install
npm run dev          # demo site
npm run typecheck
npm run build        # demo site to dist, for GitHub Pages
npm run build:lib    # library to dist-lib with type declarations
```

## License

MIT. This project is not affiliated with Apple Inc. Apple,
iPhone, iPad and Mac are trademarks of Apple Inc. No Apple
assets, icons or copy are included.
