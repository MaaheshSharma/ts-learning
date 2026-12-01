import React, { useId } from "react";

export type CheckboxGroupProps = {
  label: string;
  options: { value: string; label: string }[];
  selected: string[];
  onChange: (value: string) => void; // toggle single value
  error?: string;
  checkboxRef?: React.Ref<HTMLInputElement>;
};

export function CheckboxGroup({
  label,
  options,
  selected,
  onChange,
  error,
  checkboxRef,
}: CheckboxGroupProps) {
  const baseId = useId();
  const errorId = `${baseId}-error`;
  return (
    <fieldset className="relative" aria-describedby={error ? errorId : undefined}>
      <legend className="block text-xs font-semibold uppercase text-slate-500 mb-2">
        {label}
      </legend>
      <div className="grid grid-cols-2 gap-2.5">
        {options.map((opt, idx) => {
          const isChecked = selected.includes(opt.value);
          const id = `${baseId}-${idx}`;
          return (
            <label
              key={opt.value}
              className={`flex items-center justify-between rounded-xl border p-3 text-sm font-medium cursor-pointer transition-all duration-150 select-none ${
                isChecked
                  ? "border-indigo-600 bg-indigo-50/70 text-indigo-950"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/80"
              }`}
            >
              <span>{opt.label}</span>
              <input
                ref={idx === 0 ? checkboxRef : undefined}
                type="checkbox"
                checked={isChecked}
                onChange={() => onChange(opt.value)}
                className="sr-only"
                id={id}
              />
              <div
                aria-hidden="true"
                className={`flex h-4 w-4 items-center justify-center rounded border transition-all ${
                  isChecked
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-300 bg-white"
                }`}
              >
                {isChecked && (
                  <svg
                    aria-hidden="true"
                    className="h-3 w-3 stroke-current stroke-2"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-rose-600">
          {error}
        </p>
      )}
    </fieldset>
  );
}
