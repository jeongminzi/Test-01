import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Atoms/Badge",
  component: Badge,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { children: "BEST" },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Brand: Story = { args: { tone: "brand" } };
export const Neutral: Story = { args: { tone: "neutral", children: "일반" } };
export const Success: Story = { args: { tone: "success", children: "완료" } };
export const Warn: Story = { args: { tone: "warn", children: "대기" } };
export const Destructive: Story = { args: { tone: "destructive", children: "HOT" } };

export const AllTones: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge tone="brand">BEST</Badge>
      <Badge tone="neutral">일반</Badge>
      <Badge tone="success">완료</Badge>
      <Badge tone="warn">대기</Badge>
      <Badge tone="destructive">HOT</Badge>
    </div>
  ),
};

export const Square: Story = { args: { tone: "brand", shape: "square", children: "BEST" } };
