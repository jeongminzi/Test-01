import type { Meta, StoryObj } from "@storybook/react";
import { Camera, Heart, Sparkles, Building2 } from "lucide-react";
import { IconBadge } from "./IconBadge";

const meta: Meta<typeof IconBadge> = {
  title: "Atoms/IconBadge",
  component: IconBadge,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { icon: <Camera size={22} strokeWidth={1.5} /> },
};
export default meta;
type Story = StoryObj<typeof IconBadge>;

export const Brand: Story = { args: { tone: "brand" } };
export const Neutral: Story = { args: { tone: "neutral" } };
export const Success: Story = { args: { tone: "success" } };
export const Warn: Story = { args: { tone: "warn" } };

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <IconBadge size="sm" icon={<Heart size={18} strokeWidth={1.5} />} />
      <IconBadge size="md" icon={<Camera size={22} strokeWidth={1.5} />} />
      <IconBadge size="lg" icon={<Building2 size={24} strokeWidth={1.5} />} />
      <IconBadge size="lg" tone="warn" icon={<Sparkles size={24} strokeWidth={1.5} />} />
    </div>
  ),
};
