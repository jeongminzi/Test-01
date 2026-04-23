import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "./FormField";
import { Input } from "../../atoms/Input/Input";

const meta: Meta<typeof FormField> = {
  title: "Molecules/FormField",
  component: FormField,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof FormField>;

export const Default: Story = {
  args: {
    label: "스튜디오 이름",
    hint: "고객에게 노출되는 공식 명칭",
    children: (props) => <Input {...props} placeholder="예: 루미에르 스튜디오" />,
  },
};

export const Required: Story = {
  args: {
    label: "연락처",
    required: true,
    hint: "예약 확인 시 표시됩니다",
    children: (props) => <Input {...props} placeholder="010-0000-0000" />,
  },
};

export const WithError: Story = {
  args: {
    label: "이메일",
    error: "올바른 이메일 형식이 아닙니다",
    children: (props) => <Input {...props} invalid defaultValue="notanemail" />,
  },
};
