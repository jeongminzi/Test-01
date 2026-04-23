"use client";
import type { InputHTMLAttributes } from "react";

type Size = "sm" | "md";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  sizeVariant?: Size;
  invalid?: boolean;
}

const SIZE_CLASS: Record<Size, string> = {
  sm: "text-label px-3 py-1.5",
  md: "text-body px-3 py-2",
};

export function Input({
  sizeVariant = "md",
  invalid,
  className = "",
  ...rest
}: InputProps) {
  return (
    <input
      className={[
        "w-full bg-muted text-foreground placeholder:text-subtle-foreground",
        "rounded-control outline-none border",
        invalid ? "border-destructive" : "border-border",
        "focus:border-brand focus:ring-2 focus:ring-ring/30",
        "disabled:bg-border-muted disabled:text-muted-foreground disabled:cursor-not-allowed",
        SIZE_CLASS[sizeVariant],
        className,
      ].join(" ")}
      {...rest}
    />
  );
}
