import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Foundations/Spacing",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Tailwind v4 기본 spacing scale(4px base)을 그대로 사용합니다. 가이드: component 레벨 간격은 1~4, layout 레벨 간격은 6~12 사용 권장.",
      },
    },
  },
};
export default meta;

const SCALE = [
  { step: 1, px: 4, role: "가장 좁은 component 간격" },
  { step: 2, px: 8, role: "component 간격 (기본)" },
  { step: 3, px: 12, role: "component padding 중간" },
  { step: 4, px: 16, role: "카드 padding 표준" },
  { step: 6, px: 24, role: "layout 간격 (작음)" },
  { step: 8, px: 32, role: "layout 간격 (중간)" },
  { step: 12, px: 48, role: "layout 간격 (넓음)" },
];

export const Scale: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-3 max-w-2xl">
      {SCALE.map((s) => (
        <div key={s.step} className="flex items-center gap-4">
          <div className="w-20 shrink-0">
            <p className="text-label font-mono text-foreground">p-{s.step} / gap-{s.step}</p>
            <p className="text-caption text-muted-foreground">{s.px}px</p>
          </div>
          <div
            className="bg-brand h-4 rounded-sm"
            style={{ width: `${s.px}px` }}
          />
          <p className="text-label text-muted-foreground">{s.role}</p>
        </div>
      ))}
    </div>
  ),
};
