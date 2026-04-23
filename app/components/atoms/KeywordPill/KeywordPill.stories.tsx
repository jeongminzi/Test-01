import type { Meta, StoryObj } from "@storybook/react";
import { KeywordPill } from "./KeywordPill";

const meta: Meta<typeof KeywordPill> = {
  title: "Atoms/KeywordPill",
  component: KeywordPill,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { children: "프로필 촬영" },
};
export default meta;
type Story = StoryObj<typeof KeywordPill>;

export const Default: Story = {};
export const Active: Story = { args: { active: true } };

export const Group: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 max-w-md">
      {["프로필", "바디프로필", "웨딩", "가족", "반려동물", "커플"].map((k, i) => (
        <KeywordPill key={k} active={i === 0}>{k}</KeywordPill>
      ))}
    </div>
  ),
};
