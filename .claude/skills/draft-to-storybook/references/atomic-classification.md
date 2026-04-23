# Atomic Classification

Brad Frost's Atomic Design in four categories: atoms, molecules, organisms, templates/pages. This skill produces only the first three — templates and pages are the screens themselves, which the designer composes.

## Decision procedure

For each candidate component you pulled out of the draft, ask in order:

1. **Does it appear more than once across the draft?** If no, and it isn't an obvious primitive (like a button), skip it. Note as a deferred candidate.
2. **Is it indivisible** — a single HTML element or the smallest meaningful UI unit (an input, a button, an icon, a badge)? → **Atom.**
3. **Is it 2–5 atoms composed for a single clear purpose** (a form field = label + input + help + error; a search bar = input + icon + clear)? → **Molecule.**
4. **Is it a larger, screen-level composition** used on multiple pages (app header, data table, sidebar, modal shell)? → **Organism.**
5. **Is it specific to one screen** (dashboard hero, onboarding splash)? Not a component — leave it as part of the screen file.

## Atoms — what belongs here

Typical atom inventory, emit only what the draft actually uses:

- `Button` — variants: `primary`, `secondary`, `ghost`, `danger`. Sizes: `sm`, `md`, `lg`. States: default, hover, active, disabled, loading.
- `IconButton` — visual variant of Button for icon-only usage.
- `Input` (text) — variants: default, error; sizes: `sm`, `md`, `lg`.
- `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`.
- `Label`, `HelpText`, `ErrorText` — often small text atoms tied to form fields.
- `Text` — if the draft uses a lot of ad-hoc typography, a `Text` atom taking a `variant` prop (`body.md`, `label.sm`, etc.) keeps usage clean.
- `Heading` — `h1`–`h6` with variant mapping, if the draft has a clear heading hierarchy.
- `Icon` — a single atom that takes a `name` prop. Don't create one atom per icon.
- `Avatar`, `Badge`, `Tag`, `Divider`, `Link`, `Spinner`, `ProgressBar`.

Each atom needs stories showing every variant × size × state. Use Storybook's controls so a designer can toggle without code.

## Molecules — what belongs here

Typical molecule inventory:

- `FormField` — `<Label> + <Input> + <HelpText>/<ErrorText>`. Almost every form screen needs this; it's the canonical molecule.
- `SearchBar` — input + leading icon + optional clear button.
- `Card` — surface + padding + optional header/footer slots. Simple but appears everywhere.
- `ListItem` — avatar/icon + primary text + secondary text + trailing action.
- `NavItem` — icon + label + active indicator.
- `Breadcrumbs`, `Tabs`, `Tooltip`, `Toast`, `Alert`, `Chip` (if interactive enough to be distinct from `Tag`).

Stories show the composition options and realistic content. Don't over-parameterize — a molecule with 20 props is usually two molecules.

## Organisms — what belongs here

Typical organism inventory:

- `AppHeader`, `Sidebar`, `PageHeader`.
- `DataTable` — the big one. Sortable headers, row selection, empty state — if the draft has tables, this earns its keep.
- `FormSection` — labeled section containing form fields.
- `ModalShell` — the frame (header + body + footer + close), content is passed as children.
- `EmptyState`, `ErrorState`.
- `Menu` / `DropdownMenu`.

Organisms are allowed to know about molecules and atoms but should not know about specific screens.

## Anti-patterns — what NOT to promote

- **The one-off**: `DashboardHero`, `OnboardingSplash`, `PricingTable`. Used on one screen, tightly coupled to content. Leaves the component layer clean and keeps the skill from generating dead weight.
- **The god-component**: `Page`, `Layout` with 30 props. If something is that general, it's usually a template or a screen composition, not an organism.
- **The micro-wrapper**: `PrimaryButton` that wraps `<Button variant="primary">`. Use the variant, don't wrap.
- **The layout helper**: `HStack`, `VStack`, `Spacer`. Maybe useful, but they're infrastructure, not components — if the repo already has something similar, leave it alone; if not, consider whether Tailwind / CSS utility classes cover the need.
- **The premature composite**: a molecule assembled "in case" the designer wants it. If it's not in the draft, don't create it.

## How many components is enough?

First pass: **6 to 12** components total across all three layers for a small-to-medium draft. Larger drafts (dashboards with tables, complex forms) may justify up to ~20. More than that, and you're likely over-promoting. List the rest under "Candidates for next pass" in the handoff doc.

## Stories per component

Every component file has a co-located `.stories.*` file with, at minimum:

- A `Default` story.
- One story per meaningful variant or state (`Primary`, `Disabled`, `WithError`).
- For molecules/organisms with slots, a `WithContent` story showing realistic data.

Use `argTypes` so a designer can flip variants in the Storybook UI without editing code. That's the whole point — the designer works in Storybook + Claude Code, not in raw screen files.
