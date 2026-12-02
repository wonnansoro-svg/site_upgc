import React from 'react';
import { Check } from 'lucide-react';

export interface StepperProps {
  steps: string[];
  current: number;
}

/** Indicateur d'étapes du formulaire de candidature. */
export const Stepper: React.FC<StepperProps> = ({ steps, current }) => (
  <ol className="flex items-center gap-2 sm:gap-3" aria-label="Étapes">
    {steps.map((label, i) => {
      const done = i < current;
      const active = i === current;
      return (
        <li key={label} className="flex items-center gap-2 sm:gap-3 min-w-0" aria-current={active ? 'step' : undefined}>
          <span
            className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
              done ? 'bg-[#00703C] text-white' : active ? 'bg-[#F77F00] text-[#12100E]' : 'bg-[#E9E9E9] text-[#78716C]'
            }`}
          >
            {done ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : i + 1}
          </span>
          <span className={`hidden md:inline text-xs font-semibold truncate ${active ? 'text-[#0A0A0A]' : 'text-[#78716C]'}`}>
            {label}
          </span>
          {i < steps.length - 1 && <span className="w-4 sm:w-8 h-px bg-[#D6D3D1]" aria-hidden="true" />}
        </li>
      );
    })}
  </ol>
);
