# Token Design

The job: take a messy set of raw values pulled from a draft UI and produce two clean layers — **primitives** (raw scales, no meaning) and **semantics** (meaning-bound references to primitives). UI code references only semantics.

## Why two layers

Designers manipulate semantics because semantics describe intent ("this is the surface color"). When a brand changes, you change one primitive and every semantic pointing at it updates. When a role changes, you change one semantic and every component using it updates. A single-layer system forces designers to pick between "name it by value" (brittle) or "name it by use" (collides when a value is reused for multiple roles). The two-layer system sidesteps that.

Write this reasoning into `DESIGN_SYSTEM.md` — designers who don't get this will fight the system.

## Clustering raw values into primitives

### Color

1. Collect every hex/rgb/hsl from the draft.
2. Group by hue. For each hue family, sort by lightness.
3. Collapse near-duplicates: if two values are within ~3% lightness and ~5° hue, they're the same primitive. Pick the rounder one (or the one used more often) as the canonical value.
4. Name the family by its role in the draft, not the hex. If the draft uses a blue for primary actions, call the family `brand` (not `blue`) — that way a rebrand doesn't require a rename. Neutrals are `neutral`. Greens for success are `success`. Reds for error are `danger`. Yellows for warning are `warning`.
5. If a family has only 2–3 observed shades, generate the rest of the ramp (50/100/…/900) by interpolating in OKLCH. Only emit the steps you actually expect to need — a draft-scale system doesn't need the full 10-step ramp for every hue.

Anti-pattern: one primitive per hex in the draft. That's not a design system, that's a CSS dump with extra steps.

### Spacing

1. Collect every spacing value.
2. Decide base: if values are mostly multiples of 4, use a 4-base scale. If mostly 8, use 8. If the draft is all over (13, 17, 22…), snap to the nearest 4-base step and state that you normalized in the handoff doc.
3. Emit a scale like `space.0, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64`. Omit steps the draft never uses.
4. Prefer numeric token names over t-shirt names at the primitive layer — `space.4` is less ambiguous than `space.md`.

### Radius

Collapse to 3–5 steps: `none` (0), `sm`, `md`, `lg`, and optionally `full` (9999). Almost every draft clusters at three values regardless of how many raw numbers you found.

### Shadow

Collapse to 3–5 steps: `sm`, `md`, `lg`, `xl`, plus `none`. If the draft uses one shadow everywhere and one "big" shadow for modals, emit just those two. Designer can add more later.

### Typography

Typography tokens are composites (`size + lineHeight + weight + letterSpacing`). Name them by role, not size:

- `display.lg / display.md` — marketing hero type, if the draft uses anything display-like.
- `heading.xl / lg / md / sm` — in-app titles.
- `body.lg / md / sm` — paragraph and UI text.
- `label.md / sm` — form labels, captions, metadata.
- `code.md` — monospace, only if the draft uses it.

Font family goes in the primitive layer as `fontFamily.sans` / `fontFamily.mono`. Don't add families that aren't in the draft.

## Semantic naming

Semantics name the **role**, never the value. Patterns that hold up:

### Color semantics

- Surfaces: `color.bg.surface`, `color.bg.surface.hover`, `color.bg.surface.active`, `color.bg.muted` (secondary surface), `color.bg.inverse`.
- Brand: `color.bg.brand`, `color.bg.brand.hover`, `color.text.onBrand`.
- Status: `color.bg.success{,.muted}`, `color.bg.danger{,.muted}`, `color.bg.warning{,.muted}`, `color.bg.info{,.muted}`; matching `color.text.*` variants for text on those surfaces.
- Text: `color.text.primary`, `color.text.secondary`, `color.text.tertiary`, `color.text.disabled`, `color.text.link`, `color.text.onBrand`.
- Border: `color.border.default`, `color.border.strong`, `color.border.focus`, `color.border.danger`.

Only emit semantics that the draft actually needs. An `onBrand` text token with no brand button has nothing to point at.

### Spacing semantics

Two sub-groups:
- `space.component.*` — inside a single component (`xs/sm/md/lg`). Used for padding, gaps between atoms within a molecule.
- `space.layout.*` — between sections on a page (`sm/md/lg/xl`). Used for page-level composition.

Each semantic step maps to one primitive (e.g., `space.component.md → space.3`).

### Radius semantics

By component role: `radius.control` (buttons, inputs), `radius.card`, `radius.modal`, `radius.pill`. Four is usually enough.

### Shadow semantics

By elevation role: `shadow.card`, `shadow.popover`, `shadow.modal`, `shadow.focusRing`.

### Typography semantics

Same roles as primitive typography — the primitive layer already names by role, so the semantic layer often just re-exports. If the draft distinguishes e.g. a "marketing body" from "app body," add `body.marketing` / `body.app`; otherwise don't bother.

## The UI-uses-only-semantics rule

Bake this into the doc and into your generated components. If you find yourself wanting to reference a primitive from a component, that's a signal the semantic layer is missing something — add the semantic, don't bypass the rule. Exception: Foundations stories themselves reference primitives (they're documenting them).

## What to skip

- Do not emit z-index tokens (out of scope and usually over-engineered).
- Do not emit motion/animation tokens (explicitly out of scope).
- Do not emit breakpoint tokens unless the draft has responsive behavior.
- Do not emit opacity scales — use semantic colors with alpha baked in where needed.
