"use client";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface KeywordPillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children: ReactNode;
}

export function KeywordPill({
  active = false,
  className = "",
  children,
  ...rest
}: KeywordPillProps) {
  return (
    <button
      type="button"
      className={[
        "inline-flex items-center whitespace-nowrap text-label font-medium",
        "px-3 py-1 rounded-pill transition-colors border-[1.5px]",
        active
          ? "bg-brand text-brand-foreground border-brand"
          : "bg-card text-brand border-brand hover:bg-brand-subtle",
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
    </button>
  );
}
