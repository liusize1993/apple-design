# Apple Design component library - Doubao task 1

You are writing code for a React + TypeScript component library named Apple Design.
One component, one parameter set for phone, tablet and desktop. Form differences
are handled inside components. No mobile/desktop props, no platform names in props.

## Hard rules
- Component names are plain, no prefix: Button, Card, List, and so on.
- TypeScript with full prop types and comments on every prop.
- Colors only through semantic CSS variables, never hard-coded hex in components.
  Available tokens include --ad-bg, --ad-surface, --ad-surface-muted, --ad-text,
  --ad-muted, --ad-border, --ad-accent, --ad-on-accent, --ad-up, --ad-down,
  --ad-warning, --ad-danger, --ad-glass-bg, --ad-glass-border, --ad-shadow.
  Radius tokens --ad-radius-sm/md/lg. Spacing follows 4px grid.
- Light appearance is default. Dark is reserved through token values only.
- Liquid Glass only on floating layers. Content cards are solid.
- Mobile touch targets at least 44px. Desktop hover and keyboard focus visible.
- Red up, green down for A-shares, always with sign where a value is shown.
- No algorithm formulas, thresholds, holdings or secrets anywhere. Components
  only render values passed in.
- Prop conventions: lower camelCase; boolean state props named open, disabled,
  selected, loading; value and defaultValue; size only sm|md|lg; variant only
  primary|secondary|plain|destructive; tone only neutral|up|down|warning|danger.
  Events are on plus action, simple events return the value directly.
- Support controlled and uncontrolled where a value exists.

## Your batch, 16 foundation components
Button, Card, List, Segmented, Tabs, SearchField, Input, Toggle, Checkbox,
Tag, Badge, Avatar, Progress, Skeleton, EmptyState, Loading, Toast, Alert.
That is 18, do all 18.

## Deliverable
One folder per component is not needed. Return complete code blocks, one file
per component named like Button.tsx, plus one shared file foundation.css with
all classes prefixed ad- such as ad-button. Each component file exports the
component and its props type. No external dependencies beyond react.
At the end, list every component with its props table: name, type, default,
required or not, and every event with its payload. State clearly anything you
could not finish. Do not invent Apple official numeric values.
