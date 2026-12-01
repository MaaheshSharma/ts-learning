import React, { useId } from "react";

export type TextareaProps = {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  error?: string;
  rows?: number;
  maxLength?: number;
  textareaRef?: React.Ref<HTMLTextAreaElement>;
  id?: string;
};

export function Textarea({
  label,
  value,
  placeholder = "",
  onChange,
  error,
  rows = 3,
  maxLength,
  textareaRef,
  id: customId,
}: TextareaProps) {
  const generatedId = useId();
  const id = customId || generatedId;
  const errorId = `${id}-error`;
  return (
    <div className="relative">
      <div className="flex justify-between items-center mb-1">
        <label htmlFor={id} className="block text-xs font-semibold uppercase text-slate-500">
          {label}
        </label>
        {maxLength !== undefined && (
          <span className="text-xs text-slate-400">{value.length}/{maxLength}</span>
        )}
      </div>
      <textarea
        ref={textareaRef}
        id={id}
        rows={rows}
        maxLength={maxLength}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${
          error ? "border-rose-500 bg-rose-50/30 focus:border-rose-500" : "border-slate-300 focus:border-indigo-500"
        }`}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}
