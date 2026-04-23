import type { Meta, StoryObj } from "@storybook/react";
import { Camera, Dumbbell, Sparkles, Cake, PawPrint, Briefcase } from "lucide-react";
import { CategoryCircle } from "./CategoryCircle";

const meta: Meta<typeof CategoryCircle> = {
  title: "Molecules/CategoryCircle",
  component: CategoryCircle,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    icon: <Camera size={24} strokeWidth={1.5} />,
    label: "프로필",
  },
};
export default meta;
type Story = StoryObj<typeof CategoryCircle>;

export const Default: Story = {};
export const Active: Story = { args: { active: true } };

export const Grid: Story = {
  render: () => (
    <div className="grid grid-cols-6 gap-4 max-w-lg">
      <CategoryCircle active icon={<Camera size={24} strokeWidth={1.5} />} label="프로필" />
      <CategoryCircle icon={<Dumbbell size={24} strokeWidth={1.5} />} label="바디" />
      <CategoryCircle icon={<Sparkles size={24} strokeWidth={1.5} />} label="웨딩" />
      <CategoryCircle icon={<Cake size={24} strokeWidth={1.5} />} label="가족" />
      <CategoryCircle icon={<PawPrint size={24} strokeWidth={1.5} />} label="반려동물" />
      <CategoryCircle icon={<Briefcase size={24} strokeWidth={1.5} />} label="비즈니스" />
    </div>
  ),
};
