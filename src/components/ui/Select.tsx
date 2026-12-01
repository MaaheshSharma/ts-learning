import React, { useId } from "react";

export type SelectProps = {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  selectRef?: React.Ref<HTMLSelectElement>;
  id?: string;
};

export function Select({
  label,
  options,
  value,
  onChange,
  placeholder = "Select a country",
  error,
  selectRef,
  id: customId,
}: SelectProps) {
  const generatedId = useId();
  const id = customId || generatedId;
  const errorId = `${id}-error`;
  return (
    <div className="relative">
      <label className="block text-xs font-semibold uppercase text-slate-500 mb-1" htmlFor={id}> {label} </label>
      <div className="relative mt-1">
        <select
          ref={selectRef}
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`w-full appearance-none rounded-lg border px-3 py-2 pr-10 text-sm bg-white cursor-pointer focus:outline-none ${
            error ? "border-rose-500 bg-rose-50/30 focus:border-rose-500" : "border-slate-300 focus:border-indigo-500"
          }`}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {/* Chevron */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500">
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}
