import React, { useId } from "react";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  inputRef?: React.Ref<HTMLInputElement>;
};

export function Input({
  label,
  error,
  inputRef,
  id,
  className = "",
  autoComplete = "off",
  ...props
}: InputProps) {
  const autoId = useId();
  const inputId = id || autoId;
  const errorId = `${inputId}-error`;

  return (
    <div className="relative">
      <label
        htmlFor={inputId}
        className="block text-xs font-semibold uppercase text-slate-500 mb-1"
      >
        {label}
      </label>

      <input
        ref={inputRef}
        id={inputId}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`block w-full rounded-lg border px-3 py-2 text-sm focus:outline-none transition-colors ${
          error
            ? "border-rose-500 bg-rose-50/30 focus:border-rose-500"
            : "border-slate-300 focus:border-indigo-500"
        } ${className}`}
        {...props}
      />

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs text-rose-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
