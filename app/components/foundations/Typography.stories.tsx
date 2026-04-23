import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = { title: "Foundations/Typography", parameters: { layout: "padded" } };
export default meta;

const SIZES: { token: string; cssClass: string; size: string; role: string }[] = [
  { token: "--text-display", cssClass: "text-display", size: "36px", role: "Hero 타이틀" },
  { token: "--text-title-lg", cssClass: "text-title-lg", size: "24px", role: "큰 섹션 타이틀" },
  { token: "--text-title", cssClass: "text-title", size: "20px", role: "섹션 타이틀" },
  { token: "--text-title-sm", cssClass: "text-title-sm", size: "18px", role: "카드 제목" },
  { token: "--text-body-lg", cssClass: "text-body-lg", size: "16px", role: "강조 본문" },
  { token: "--text-body", cssClass: "text-body", size: "14px", role: "기본 본문" },
  { token: "--text-label", cssClass: "text-label", size: "12px", role: "폼 레이블·칩" },
  { token: "--text-caption", cssClass: "text-caption", size: "10px", role: "타임스탬프·마이크로 라벨" },
];

export const Scale: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-6 max-w-3xl">
      {SIZES.map((s) => (
        <div key={s.token} className="flex items-baseline gap-6 border-b border-border-muted pb-4">
          <div className="w-40 shrink-0">
            <p className="text-label font-mono text-muted-foreground">{s.cssClass}</p>
            <p className="text-caption text-subtle-foreground">{s.size} · {s.role}</p>
          </div>
          <p className={[s.cssClass, "font-medium text-foreground"].join(" ")}>
            다람쥐 헌 쳇바퀴에 타고파
          </p>
        </div>
      ))}
    </div>
  ),
};

export const Weights: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-3 max-w-3xl">
      <p className="text-title font-normal text-foreground">font-normal · 400</p>
      <p className="text-title font-medium text-foreground">font-medium · 500</p>
      <p className="text-title font-semibold text-foreground">font-semibold · 600</p>
      <p className="text-title font-bold text-foreground">font-bold · 700</p>
    </div>
  ),
};
