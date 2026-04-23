import type { HTMLAttributes, ReactNode } from "react";

type Variant = "surface" | "surface-lg" | "outlined";
type Padding = "sm" | "md" | "lg";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: Variant;
  padding?: Padding;
  interactive?: boolean;
  children: ReactNode;
}

const VARIANT_CLASS: Record<Variant, string> = {
  surface: "bg-card text-card-foreground rounded-card shadow-card",
  "surface-lg": "bg-card text-card-foreground rounded-card-lg shadow-card-hover",
  outlined: "bg-card text-card-foreground rounded-card border border-border-muted",
};

const PADDING_CLASS: Record<Padding, string> = {
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

export function Card({
  variant = "surface",
  padding = "md",
  interactive,
  className = "",
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={[
        VARIANT_CLASS[variant],
        PADDING_CLASS[padding],
        interactive
          ? "transition-all hover:shadow-card-hover hover:-translate-y-0.5 cursor-pointer"
          : "",
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}
