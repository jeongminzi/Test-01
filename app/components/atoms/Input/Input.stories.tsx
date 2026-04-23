import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Atoms/Input",
  component: Input,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  argTypes: {
    sizeVariant: { control: "select", options: ["sm", "md"] },
    invalid: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: { placeholder: "값을 입력하세요" },
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};
export const Small: Story = { args: { sizeVariant: "sm" } };
export const Invalid: Story = { args: { invalid: true, defaultValue: "잘못된 값" } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "비활성" } };
