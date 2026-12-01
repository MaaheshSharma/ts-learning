import React, { useId } from "react";

export type RadioGroupProps = {
  label: string;
  name: string; // html name attribute for grouping
  options: { value: string; label: string }[];
  selected: string;
  onChange: (value: string) => void;
  error?: string;
  radioRef?: React.Ref<HTMLInputElement>;
};

export function RadioGroup({
  label,
  name,
  options,
  selected,
  onChange,
  error,
  radioRef,
}: RadioGroupProps) {
  const baseId = useId();
  const errorId = `${baseId}-error`;
  return (
    <fieldset className="relative" aria-describedby={error ? errorId : undefined}>
      <legend className="block text-xs font-semibold uppercase text-slate-500 mb-2">
        {label}
      </legend>
      <div className="grid grid-cols-3 gap-2.5">
        {options.map((opt, idx) => {
          const isSelected = selected === opt.value;
          const id = `${baseId}-${idx}`;
          return (
            <label
              key={opt.value}
              className={`relative flex items-center justify-between rounded-xl border p-3 text-sm font-medium cursor-pointer transition-all duration-150 select-none ${
                isSelected
                  ? "border-indigo-600 bg-indigo-50/70 text-indigo-950 ring-1 ring-indigo-600"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/80"
              }`}
            >
              <span>{opt.label}</span>
              <input
                ref={idx === 0 ? radioRef : undefined}
                type="radio"
                name={name}
                value={opt.value}
                checked={isSelected}
                onChange={(e) => onChange(e.target.value)}
                className="sr-only"
                id={id}
              />
              <div
                aria-hidden="true"
                className={`flex h-4 w-4 items-center justify-center rounded-full border transition-all ${
                  isSelected ? "border-indigo-600 bg-white" : "border-slate-300 bg-white"
                }`}
              >
                {isSelected && <div className="h-2 w-2 rounded-full bg-indigo-600" />}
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
