import type { ReactNode } from "react";

type Tone = "brand" | "neutral" | "success" | "warn" | "destructive";
type Shape = "pill" | "square";

export interface BadgeProps {
  tone?: Tone;
  shape?: Shape;
  children: ReactNode;
  className?: string;
}

const TONE_CLASS: Record<Tone, string> = {
  brand: "bg-brand text-brand-foreground",
  neutral: "bg-muted text-muted-foreground",
  success: "bg-ok-subtle text-ok-subtle-foreground",
  warn: "bg-warn-subtle text-warn-subtle-foreground",
  destructive: "bg-destructive text-destructive-foreground",
};

export function Badge({
  tone = "neutral",
  shape = "pill",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center text-caption font-bold px-2 py-0.5",
        shape === "pill" ? "rounded-pill" : "rounded-[4px]",
        TONE_CLASS[tone],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
