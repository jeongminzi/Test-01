import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Badge } from "../../atoms/Badge/Badge";

const meta: Meta<typeof Card> = {
  title: "Molecules/Card",
  component: Card,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: ["surface", "surface-lg", "outlined"] },
    padding: { control: "select", options: ["sm", "md", "lg"] },
    interactive: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Surface: Story = {
  args: {
    variant: "surface",
    children: (
      <>
        <p className="text-label font-bold text-foreground">루미에르 스튜디오</p>
        <p className="text-caption text-muted-foreground mt-1">서울 강남구 · ₩50,000부터</p>
      </>
    ),
  },
};

export const SurfaceLg: Story = {
  args: {
    variant: "surface-lg",
    padding: "lg",
    children: (
      <>
        <Badge tone="brand">BEST</Badge>
        <p className="text-title-sm font-bold text-foreground mt-3">프로필 촬영 패키지</p>
        <p className="text-body text-muted-foreground mt-1">정식 인기 스튜디오 큐레이션</p>
      </>
    ),
  },
};

export const Outlined: Story = {
  args: {
    variant: "outlined",
    children: <p className="text-body text-foreground">아웃라인형 보조 카드</p>,
  },
};

export const Interactive: Story = {
  args: {
    variant: "surface-lg",
    interactive: true,
    padding: "lg",
    children: (
      <>
        <p className="text-title-sm font-bold text-foreground">소비자 화면</p>
        <p className="text-label text-muted-foreground mt-1">스튜디오 탐색 → 예약 → 결제</p>
        <span className="inline-block mt-3 text-body font-medium text-brand">열기 →</span>
      </>
    ),
  },
};
