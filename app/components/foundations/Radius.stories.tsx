import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = { title: "Foundations/Radius", parameters: { layout: "padded" } };
export default meta;

const SEMANTIC = [
  { token: "rounded-control", value: "8px", role: "버튼·인풋" },
  { token: "rounded-card", value: "12px", role: "기본 카드" },
  { token: "rounded-card-lg", value: "16px", role: "강조 카드" },
  { token: "rounded-icon-container", value: "28px", role: "로고 컨테이너" },
  { token: "rounded-pill", value: "9999px", role: "Pill / 원형" },
];

export const Semantic: StoryObj = {
  render: () => (
    <div className="grid grid-cols-3 gap-6 max-w-3xl">
      {SEMANTIC.map((s) => (
        <div key={s.token} className="flex flex-col items-center gap-2">
          <div
            className={[
              "w-24 h-24 bg-brand-subtle border border-brand",
              s.token,
            ].join(" ")}
          />
          <p className="text-label font-mono text-foreground">{s.token}</p>
          <p className="text-caption text-muted-foreground">
            {s.value} · {s.role}
          </p>
        </div>
      ))}
    </div>
  ),
};
