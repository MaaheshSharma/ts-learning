import React from "react";

export type StepItem = {
  number: number;
  label: string;
};

export type StepperProps = {
  steps: StepItem[];
  currentStep: number;
};

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.number;
          const isActive = currentStep === step.number;

          return (
            <React.Fragment key={step.number}>
              {/* Step Circle & Label */}
              <div
                aria-current={isActive ? "step" : undefined}
                className="flex flex-col items-center"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-all duration-200 ${
                    isCompleted
                      ? "bg-indigo-600 text-white"
                      : isActive
                        ? "border-2 border-indigo-600 bg-white text-indigo-600 shadow-sm ring-4 ring-indigo-50"
                        : "border border-slate-200 bg-slate-50 text-slate-400"
                  }`}
                >
                  {isCompleted ? (
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4 stroke-current stroke-2"
                      viewBox="0 0 24 24"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    step.number
                  )}
                </div>
                <span
                  className={`mt-1.5 text-xs font-semibold ${
                    isActive
                      ? "text-indigo-600"
                      : isCompleted
                        ? "text-slate-700"
                        : "text-slate-400"
                  }`}
                >
                  {step.label}
                </span>
              </div>

              {/* Connecting Line (except after last step) */}
              {index < steps.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 transition-all duration-300 ${
                    currentStep > index + 1 ? "bg-indigo-600" : "bg-slate-200"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
