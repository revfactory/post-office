"use client";

import { Step, STEP_LABELS } from "@/types";
import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: Step;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  const steps = [1, 2, 3, 4, 5] as Step[];

  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((step, i) => {
        const isCompleted = step < currentStep;
        const isCurrent = step === currentStep;

        return (
          <div key={step} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all
                  ${isCompleted ? "bg-primary text-white" : ""}
                  ${isCurrent ? "bg-primary text-white ring-4 ring-blue-200" : ""}
                  ${!isCompleted && !isCurrent ? "bg-gray-200 text-muted" : ""}
                `}
              >
                {isCompleted ? <Check size={18} /> : step}
              </div>
              <span
                className={`mt-2 text-xs whitespace-nowrap ${
                  isCurrent ? "text-primary font-bold" : "text-muted"
                }`}
              >
                {STEP_LABELS[step]}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`w-12 h-0.5 mx-1 mt-[-1rem] ${
                  step < currentStep ? "bg-primary" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
