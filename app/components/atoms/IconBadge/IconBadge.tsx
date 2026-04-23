import type { ReactNode } from "react";

type Size = "sm" | "md" | "lg";
type Tone = "brand" | "neutral" | "success" | "warn";

export interface IconBadgeProps {
  icon: ReactNode;
  size?: Size;
  tone?: Tone;
  className?: string;
}

const SIZE_CLASS: Record<Size, string> = {
  sm: "w-8 h-8 text-[18px]",
  md: "w-12 h-12 text-[22px]",
  lg: "w-14 h-14 text-[24px]",
};

const TONE_CLASS: Record<Tone, string> = {
  brand: "bg-brand-subtle text-brand",
  neutral: "bg-muted text-foreground",
  success: "bg-ok-subtle text-ok-subtle-foreground",
  warn: "bg-warn-subtle text-warn-subtle-foreground",
};

export function IconBadge({
  icon,
  size = "md",
  tone = "brand",
  className = "",
}: IconBadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center justify-center rounded-card",
        SIZE_CLASS[size],
        TONE_CLASS[tone],
        className,
      ].join(" ")}
    >
      {icon}
    </span>
  );
}
