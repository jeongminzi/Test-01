import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = { title: "Foundations/Shadow", parameters: { layout: "padded" } };
export default meta;

const SHADOWS = [
  { token: "shadow-card", role: "기본 카드" },
  { token: "shadow-card-hover", role: "호버 상태 카드" },
  { token: "shadow-overlay", role: "드롭다운·팝오버" },
  { token: "shadow-modal", role: "모달·시트" },
];

export const Scale: StoryObj = {
  render: () => (
    <div className="grid grid-cols-2 gap-8 max-w-3xl p-8">
      {SHADOWS.map((s) => (
        <div key={s.token} className="flex flex-col items-center gap-3">
          <div className={["w-40 h-24 bg-card rounded-card", s.token].join(" ")} />
          <p className="text-label font-mono text-foreground">{s.token}</p>
          <p className="text-caption text-muted-foreground">{s.role}</p>
        </div>
      ))}
    </div>
  ),
};
