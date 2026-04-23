---
name: draft-to-storybook
description: Turns a draft UI repo (from a PM or designer with hardcoded values and no components) into a token-based design system with Atomic-structure Storybook. Detects stack, finds or creates token files (color/typography/spacing/radius/shadow in primitive + semantic layers), extracts Atoms/Molecules/Organisms, emits Storybook stories, component code, and a handoff doc. Use whenever the user hands over a draft UI and wants a design system, Storybook, design tokens, or Atomic components — even if they say "extract a design system from this repo," "set up Storybook for this draft," "convert these screens into components," "prepare this for designers to work in Claude Code," "my PM sent me this UI, formalize it," "pull reusable components out," or "audit whether tokens are used correctly." Always trigger when a repo URL or local path comes with a request to formalize, tokenize, or componentize the UI.
---

# Draft UI → Storybook Design System

## Why this skill exists

A product manager or early-stage designer has produced a draft UI and pushed it to GitHub. The draft looks fine visually but underneath:

- Colors, spacings, radii, shadows are hardcoded — no tokens.
- The same UI element (e.g., a card) is re-implemented inline on every screen — no reusable components.
- There is no Storybook, so designers cannot iterate on the system independently.

The goal is to transform that raw draft into a **token-based design system with an Atomic-structured Storybook**, so that downstream designers can use Claude Code against the Storybook (not against raw screens) and trust that what they change propagates correctly.

Your job is to do that transformation end-to-end from the repo the user points at.

## Inputs

The user will give you one of:

1. A GitHub URL (e.g., `https://github.com/org/repo` or a branch/tree URL).
2. A local path to an already-cloned repo.
3. A PR URL whose branch contains the draft.

If they give a GitHub URL, clone it to a workspace directory (e.g., `/tmp/draft-to-storybook/<repo-name>`) with `gh repo clone` or `git clone`. Work on a new branch like `design-system/initial-setup` so your output is reviewable. If they give a local path, confirm the path and whether you should create a new branch there.

If the user has not specified which screens they consider "the draft UI," ask — but offer a best guess first (e.g., "I see `src/pages/**/*.tsx` and `src/screens/*` — should I treat those as the draft?"). Don't stall on clarification you can resolve from the repo itself.

## What you produce

End state, in the repo:

1. **Token files** in the format matching the stack (see `references/stack-detection.md`):
   - `primitive` layer — raw scales (e.g., `blue.500`, `space.4`, `radius.md`). No meaning.
   - `semantic` layer — meaning-bound (e.g., `color.bg.surface`, `color.text.primary`, `space.component.md`). Maps to primitives.
   - UI code references **only semantic** tokens. Primitives exist only so semantics can refer to them. Explain this in the generated doc so designers understand it.
2. **Storybook setup** (`.storybook/` config + dependencies in `package.json` if absent).
3. **Component files** co-located with `.stories.tsx` (or `.stories.jsx` / `.stories.svelte` — match the stack), organized as:
   ```
   src/components/
     atoms/
     molecules/
     organisms/
   ```
4. **Foundations stories** — a `Foundations/` section in Storybook showing every token visually (color swatches, type scale, spacing ruler, radius samples, shadow samples). This is how designers inspect the system.
5. **`DESIGN_SYSTEM.md`** at repo root — the handoff doc (see "Handoff doc" section below).
6. **A new branch** with a single coherent commit (or a small number of logical commits), pushed if the user authorized it — otherwise just local.

## Workflow

Follow these phases in order. Each phase has a clear purpose; don't skip ahead.

### Phase 1 — Ingest and detect the stack

Read the repo structure. You're looking for:

- **Framework**: `package.json` dependencies (`react`, `vue`, `svelte`, `next`, `nuxt`, `solid-js`, …).
- **Styling system**: Tailwind (`tailwind.config.*`), CSS-in-JS (`styled-components`, `@emotion/*`, `vanilla-extract`), plain CSS/SCSS, CSS modules, CSS variables.
- **TS vs. JS**: presence of `tsconfig.json`.
- **Existing Storybook**: `.storybook/` directory or `@storybook/*` dependencies.
- **Package manager**: `pnpm-lock.yaml` / `yarn.lock` / `package-lock.json` / `bun.lockb`.
- **Monorepo**: `pnpm-workspace.yaml`, `turbo.json`, `nx.json`, root `packages/`.

Write the detected stack down (briefly, in chat) before proceeding — it governs every file format downstream. See `references/stack-detection.md` for format choices per stack.

### Phase 2 — Detect the existing design system (if any)

Before designing anything new, check whether there's something to extend. Look for:

- Token files: `tokens.{json,ts,css}`, `design-tokens/`, `theme.{ts,js}`, Tailwind `theme.extend`, CSS custom properties (`--color-*`, `--space-*`) in global stylesheets.
- Component library: an existing `src/components/` with any structure, existing `.stories.*` files.
- Style guides: `STYLE_GUIDE.md`, `DESIGN.md`.

Classify the finding as one of:

- **None** → design from scratch.
- **Partial** (e.g., a few colors in Tailwind config, but no semantic layer, no Storybook) → extend what exists. Never rename existing tokens unless they collide — instead, layer semantic tokens on top of what's there.
- **Full** (tokens + Storybook + atomic components) → the skill may not be the right fit; confirm with the user what they actually want changed.

State your classification and the reasoning in one short message before continuing.

### Phase 3 — Survey the draft and extract raw values

Read every draft screen/page file. Pull out every hardcoded value in five categories:

| Category | What to collect |
|---|---|
| Color | Every hex, rgb(a), hsl, named color. Note where each is used (background / text / border). |
| Typography | Every `font-size`, `font-weight`, `font-family`, `line-height`, `letter-spacing`. Record together — typography tokens are composites. |
| Spacing | Every `margin`, `padding`, `gap`, `top/right/bottom/left`, container `width/height` that's not content-driven. |
| Radius | Every `border-radius`. |
| Shadow | Every `box-shadow`. |

Don't try to be exhaustive in one read — a `Grep` for hex colors, `px|rem` values, `box-shadow:`, `border-radius:`, etc., across the draft folder is faster than reading every file linearly. For Tailwind-style codebases, also grep arbitrary-value brackets like `bg-[#…]`, `p-[12px]`, `rounded-[6px]`.

Motion is explicitly out of scope — do not extract or emit motion tokens.

### Phase 4 — Cluster into primitives, then assign semantics

This is the step where the skill earns its keep. See `references/token-design.md` for the full treatment; the short version:

1. **Cluster** near-duplicate raw values into canonical primitives. `#333` and `#343434` are the same primitive. `15px` and `16px` near each other probably collapse to one spacing step. Be willing to round — a designer later will thank you for a clean scale.
2. **Build primitive scales**:
   - Color: one scale per hue family actually used (e.g., `neutral.50..900`, `brand.50..900`, `success.50..700`, `danger.50..700`). Only include hues that appear.
   - Spacing: a 4- or 8-based scale that covers observed values (`space.0, 1, 2, 3, 4, 6, 8, 12, 16, 24, 32`). Pick the base that fits the draft; don't force 4 if the draft is clearly 8-based.
   - Typography: scale by role, not size (display / heading / body / label / code), each with size + line-height + weight.
   - Radius: 3–5 steps (`none, sm, md, lg, full`).
   - Shadow: 3–5 steps (`sm, md, lg, xl`), plus `none`.
3. **Assign semantics**. For every place a primitive is used in the draft, pick a semantic name that describes the *role*, not the *value*:
   - `color.bg.surface`, `color.bg.surface.hover`, `color.bg.muted`, `color.text.primary`, `color.text.secondary`, `color.text.onBrand`, `color.border.default`, `color.border.focus`.
   - `space.component.xs/sm/md/lg`, `space.layout.sm/md/lg`.
   - `radius.control`, `radius.card`, `radius.pill`.
   - `shadow.card`, `shadow.overlay`, `shadow.focus`.
   Semantics don't have to 1:1 match primitives — that's the point. If the draft uses three near-identical greys for borders, they all map to `color.border.default` and the visual clutter collapses.

UI code **only ever references semantic tokens**. Write this rule into `DESIGN_SYSTEM.md` and enforce it in the refactored components.

### Phase 5 — Identify Atomic components

Walk the draft screens again, this time looking for recurring patterns. Classify:

- **Atoms** — indivisible UI primitives. Examples: `Button`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`, `Label`, `Icon`, `Avatar`, `Tag`, `Badge`, `Divider`, `Link`, `Spinner`.
- **Molecules** — small compositions of atoms that have a name in the product. Examples: `FormField` (label + input + help text + error), `SearchBar` (input + icon + clear button), `Card` (surface + padding + optional header/footer slots), `ListItem`, `NavItem`, `Breadcrumbs`, `Tooltip` content, `Alert`, `Toast`.
- **Organisms** — larger compositions that appear on multiple screens and have clear responsibility. Examples: `AppHeader`, `Sidebar`, `DataTable`, `FormSection`, `EmptyState`, `PageHeader`, `ModalShell`.

See `references/atomic-classification.md` for heuristics on what belongs where and, importantly, what **not** to promote.

Rule of thumb for what gets promoted: the component must either (a) already appear more than once in the draft, or (b) be a generic primitive that obviously would. One-off screen compositions (e.g., "DashboardHeroBanner" used on exactly one page) are **not** components — leave them inline.

Scope sanity: don't try to extract 40 components from a small draft. A first pass that produces 6–12 well-chosen components is far more useful than a sprawling inventory. Note what you deferred in `DESIGN_SYSTEM.md` under "Candidates for next pass."

### Phase 6 — Generate the output

Per-stack file formats are in `references/stack-detection.md`. In all cases:

- Token files go first (so components can import from them).
- Each component has: the component file, a `.stories.*` file showing each variant, and if the stack supports it a short `README.md` or JSDoc on the component's props.
- `Foundations/` stories render the tokens visually (swatches / scale rulers / samples). Designers inspect the system through these.
- `.storybook/main.*` registers stories glob (e.g., `src/**/*.stories.@(ts|tsx|js|jsx)`).
- Install commands (if deps are missing): prefer the detected package manager. Don't run `npm install` — just note the commands in the final summary so the user can run them.

Refactor the original draft screens to use the new components + semantic tokens **only if it can be done in one pass without breaking behavior**. If the draft has logic tangled with the markup, leave the screens alone and note in `DESIGN_SYSTEM.md` that the migration of screen files is a follow-up.

### Phase 7 — Handoff doc

Produce `DESIGN_SYSTEM.md` at the repo root. Include:

1. **Stack** — what was detected.
2. **What was already here** — existing design-system pieces found (or "none").
3. **Token layers** — a short explanation of primitive vs. semantic and the rule that UI references semantics only.
4. **Token tables** — one compact table per category, listing semantic name → primitive reference → example use.
5. **Component inventory** — atoms / molecules / organisms with one-line purpose each.
6. **How to extend** — three concrete recipes: "add a new semantic color," "add a new variant to an atom," "promote a screen pattern to a molecule." Keep each under 10 lines.
7. **Deferred** — things intentionally not included and why.
8. **Designer workflow** — 3–5 lines on how a designer opens Storybook, iterates with Claude Code against Foundations/Components, and ships a change.

### Phase 8 — Summarize to the user

In chat, after the files are written:

- One-paragraph overview of what was detected and what was produced.
- Token counts per category.
- Component counts per layer.
- Commands to install deps (if any) and run Storybook.
- Explicit list of anything deferred.

Keep it short — the details live in `DESIGN_SYSTEM.md`.

## References

- `references/stack-detection.md` — per-stack file formats, config snippets, package-manager specifics.
- `references/token-design.md` — clustering strategies, primitive vs. semantic patterns, naming conventions, color-ramp generation when only 2–3 shades are observed.
- `references/atomic-classification.md` — Atom / Molecule / Organism heuristics with worked examples, and anti-patterns (what not to promote).

Read a reference only when you hit its phase. Don't preload them.

## Guardrails

- **Do not invent a brand palette.** If the draft has two blues and a grey, the system has two blues and a grey. Don't add `purple.500` because "you might need it."
- **Do not rename existing tokens.** If the repo has `primary: #3b82f6`, semantic `color.bg.brand` points at it. Renaming breaks downstream code.
- **Do not skip the semantic layer** even if the draft is tiny. A four-color draft still benefits from semantics — it's the layer designers manipulate.
- **Do not emit motion tokens.** Out of scope by design.
- **Do not over-promote components.** If something appears once, it's not a component yet. Note it as a candidate, move on.
- **Do not commit-and-push without confirming.** Create a branch, stage the changes, show a summary, then ask before pushing.
