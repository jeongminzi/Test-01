# Stack Detection & File Formats

This reference tells you how to emit tokens, components, and Storybook config for each common stack. Read the section that matches the detected stack.

## Detecting the stack

Read these files in order — they give you a complete picture:

1. `package.json` → framework + styling libs + existing Storybook
2. `tsconfig.json` → TS or JS
3. `tailwind.config.{js,ts,mjs,cjs}` → Tailwind with custom theme?
4. `postcss.config.*` → PostCSS pipeline
5. `vite.config.*` / `next.config.*` / `nuxt.config.*` / `svelte.config.*` → build tool and framework flavor
6. Source extensions (`.tsx` vs `.vue` vs `.svelte`) → confirm framework
7. `.storybook/main.*` → existing Storybook config
8. `pnpm-lock.yaml` / `yarn.lock` / `package-lock.json` / `bun.lockb` → package manager

State the detected stack in one line before generating anything: `"React + TS + Tailwind + pnpm, no Storybook."`

## React + Tailwind

**Token files:**

- Put primitive tokens in `tailwind.config.ts` under `theme.extend` (colors, spacing, borderRadius, boxShadow, fontFamily, fontSize).
- Put semantic tokens in `src/styles/tokens.css` as CSS custom properties under `:root` and reference them from Tailwind via `theme.extend.colors.background = 'rgb(var(--color-bg-surface) / <alpha-value>)'` style.
- Components use Tailwind semantic classes (e.g., `bg-surface text-primary`). Do **not** allow arbitrary values like `bg-[#fff]` in committed code — that defeats the token layer.

**Component files:** `.tsx` for the component, co-located `.stories.tsx`.

**Storybook:** `@storybook/react-vite` or `@storybook/nextjs` depending on build tool. Stories glob: `"../src/**/*.stories.@(ts|tsx)"`.

## React + CSS-in-JS (styled-components / Emotion)

**Token files:** `src/tokens/primitive.ts` and `src/tokens/semantic.ts` as plain TS objects. Export a `theme` object combining them. Wrap app in `<ThemeProvider theme={theme}>`.

**Components:** `styled.button\`color: ${({theme}) => theme.color.text.primary};\`` — semantic names always.

## React + CSS Modules / Plain CSS

**Token files:** `src/styles/tokens.css` with `:root { --color-bg-surface: …; }`. Components reference via `var(--color-bg-surface)` in their `.module.css` files.

**Storybook:** same as React + Tailwind.

## Next.js (app router)

Same as React but:
- Tokens CSS import in `app/globals.css` (already imported in the app router template).
- Storybook needs `@storybook/nextjs` preset for font/image handling.

## Vue 3

**Token files:** `src/tokens/primitive.ts` + `src/tokens/semantic.ts`, exported as a `theme` module. Pair with CSS custom properties in `src/styles/tokens.css` for template-time references.

**Components:** `.vue` SFCs with `<style>` using `var(--…)` references. Stories in `.stories.ts` using `@storybook/vue3`.

## Svelte / SvelteKit

**Token files:** `src/lib/tokens/primitive.ts` + `semantic.ts`. CSS vars in `src/app.css`.

**Components:** `.svelte` with `<style>` referencing CSS vars. Stories using `@storybook/svelte-vite`.

## Generic fallback

If the stack doesn't match any of the above, default to a framework-agnostic approach:

- Tokens as `design-tokens/primitive.json` and `design-tokens/semantic.json` following [W3C Design Token format](https://tr.designtokens.org/format/).
- Emit a `tokens.css` derived from the JSON.
- Components as whatever the repo is already using.
- Storybook setup only if the framework is supported by a Storybook renderer.

State explicitly in the handoff doc that you fell back to this mode and why.

## Package manager commands

Use the detected package manager. Common needs:

| Need | pnpm | yarn | npm | bun |
|---|---|---|---|---|
| Install | `pnpm install` | `yarn` | `npm install` | `bun install` |
| Add dep | `pnpm add -D <pkg>` | `yarn add -D <pkg>` | `npm i -D <pkg>` | `bun add -d <pkg>` |
| Run script | `pnpm <script>` | `yarn <script>` | `npm run <script>` | `bun <script>` |

Don't actually run installs — emit the commands in the final summary.

## Installing Storybook from scratch

When Storybook is absent, prefer `storybook@latest init` via the detected package manager. Do not run it yourself — emit it in the summary alongside a minimal `.storybook/main.ts` that registers the stories glob and the appropriate framework preset, so the user can either run `init` or apply your hand-authored config.
