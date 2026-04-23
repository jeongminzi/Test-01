import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Foundations/Colors",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "UI 코드는 semantic 토큰만 참조합니다. primitive(`--p-*`)는 semantic이 참조하는 raw 값이며 직접 쓰지 않습니다.",
      },
    },
  },
};
export default meta;

type Swatch = { name: string; css: string; note?: string };

const SEMANTIC_GROUPS: { title: string; swatches: Swatch[] }[] = [
  {
    title: "Surface / Foreground",
    swatches: [
      { name: "background", css: "bg-background", note: "앱 배경" },
      { name: "foreground", css: "bg-foreground", note: "기본 텍스트 색" },
      { name: "card", css: "bg-card", note: "카드 배경" },
      { name: "muted", css: "bg-muted", note: "약한 섹션 구분" },
      { name: "muted-foreground", css: "bg-muted-foreground", note: "보조 텍스트" },
      { name: "subtle-foreground", css: "bg-subtle-foreground", note: "가장 약한 텍스트" },
    ],
  },
  {
    title: "Brand",
    swatches: [
      { name: "brand", css: "bg-brand" },
      { name: "brand-foreground", css: "bg-brand-foreground" },
      { name: "brand-subtle", css: "bg-brand-subtle" },
      { name: "accent", css: "bg-accent" },
    ],
  },
  {
    title: "Border / Ring",
    swatches: [
      { name: "border", css: "bg-border" },
      { name: "border-muted", css: "bg-border-muted" },
      { name: "ring", css: "bg-ring" },
    ],
  },
  {
    title: "Status",
    swatches: [
      { name: "destructive", css: "bg-destructive" },
      { name: "destructive-subtle", css: "bg-destructive-subtle" },
      { name: "warn", css: "bg-warn" },
      { name: "warn-subtle", css: "bg-warn-subtle" },
      { name: "ok", css: "bg-ok" },
      { name: "ok-subtle", css: "bg-ok-subtle" },
    ],
  },
];

function SwatchCard({ name, css, note }: Swatch) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={[
          "w-14 h-14 rounded-card border border-border-muted shrink-0",
          css,
        ].join(" ")}
      />
      <div className="min-w-0">
        <p className="text-label font-medium text-foreground font-mono">{name}</p>
        {note && <p className="text-caption text-muted-foreground mt-0.5">{note}</p>}
      </div>
    </div>
  );
}

export const Semantic: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-8 max-w-3xl">
      {SEMANTIC_GROUPS.map((group) => (
        <section key={group.title}>
          <h3 className="text-title-sm font-bold text-foreground mb-3">{group.title}</h3>
          <div className="grid grid-cols-2 gap-4">
            {group.swatches.map((s) => (
              <SwatchCard key={s.name} {...s} />
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

const PRIMITIVES: Swatch[] = [
  { name: "brand-50", css: "bg-[var(--p-brand-50)]" },
  { name: "brand-100", css: "bg-[var(--p-brand-100)]" },
  { name: "brand-300", css: "bg-[var(--p-brand-300)]" },
  { name: "brand-500", css: "bg-[var(--p-brand-500)]" },
  { name: "brand-700", css: "bg-[var(--p-brand-700)]" },
  { name: "neutral-0", css: "bg-[var(--p-neutral-0)]" },
  { name: "neutral-50", css: "bg-[var(--p-neutral-50)]" },
  { name: "neutral-100", css: "bg-[var(--p-neutral-100)]" },
  { name: "neutral-200", css: "bg-[var(--p-neutral-200)]" },
  { name: "neutral-400", css: "bg-[var(--p-neutral-400)]" },
  { name: "neutral-500", css: "bg-[var(--p-neutral-500)]" },
  { name: "neutral-700", css: "bg-[var(--p-neutral-700)]" },
  { name: "neutral-900", css: "bg-[var(--p-neutral-900)]" },
];

export const Primitives: StoryObj = {
  render: () => (
    <div className="max-w-3xl">
      <p className="text-body text-muted-foreground mb-4">
        참조 전용 — 컴포넌트에서 직접 쓰지 마세요.
      </p>
      <div className="grid grid-cols-3 gap-3">
        {PRIMITIVES.map((s) => (
          <SwatchCard key={s.name} {...s} />
        ))}
      </div>
    </div>
  ),
};
