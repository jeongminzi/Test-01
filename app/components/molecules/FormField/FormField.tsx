"use client";
import type { ReactNode } from "react";
import { useId } from "react";

export interface FormFieldProps {
  label: string;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}

export function FormField({ label, hint, error, required, children }: FormFieldProps) {
  const id = useId();
  const descId = `${id}-desc`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label font-medium text-foreground">
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": hint || error ? descId : undefined,
      })}
      {(hint || error) && (
        <p
          id={descId}
          className={[
            "text-caption",
            error ? "text-destructive" : "text-muted-foreground",
          ].join(" ")}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
