"use client";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface CategoryCircleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  active?: boolean;
}

export function CategoryCircle({
  icon,
  label,
  active = false,
  className = "",
  ...rest
}: CategoryCircleProps) {
  return (
    <button
      type="button"
      className={["flex flex-col items-center gap-1.5 focus:outline-none", className].join(" ")}
      {...rest}
    >
      <span
        className={[
          "flex h-14 w-14 items-center justify-center rounded-pill border-2 bg-card transition-colors",
          active ? "border-brand bg-brand-subtle" : "border-border",
        ].join(" ")}
      >
        <span className={active ? "text-brand" : "text-foreground"}>{icon}</span>
      </span>
      <span
        className={[
          "text-label font-medium",
          active ? "text-brand" : "text-muted-foreground",
        ].join(" ")}
      >
        {label}
      </span>
    </button>
  );
}
