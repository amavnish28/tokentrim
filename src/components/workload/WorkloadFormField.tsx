import type { ReactNode } from "react";

interface WorkloadFormFieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function getFieldDescribedBy(
  id: string,
  hint?: string,
  error?: string,
): string | undefined {
  const ids: string[] = [];
  if (hint) {
    ids.push(`${id}-hint`);
  }
  if (error) {
    ids.push(`${id}-error`);
  }
  return ids.length > 0 ? ids.join(" ") : undefined;
}

export function WorkloadFormField({
  id,
  label,
  hint,
  error,
  children,
  className = "",
}: WorkloadFormFieldProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={id}
        className="text-sm font-medium text-slate-200"
      >
        {label}
        <span aria-hidden="true" className="ml-1 text-teal-400">
          *
        </span>
      </label>

      {children}

      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-slate-400">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs font-medium text-rose-300"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
