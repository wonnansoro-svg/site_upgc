import React from 'react';

export interface FilterOption<T extends string> {
  id: T;
  label: string;
}

export interface FiltersProps<T extends string> {
  label: string;
  options: FilterOption<T>[];
  value: T | 'all';
  allLabel: string;
  onChange: (value: T | 'all') => void;
}

/** Rangée de filtres en pilules (un seul choix). */
export function Filters<T extends string>({ label, options, value, allLabel, onChange }: FiltersProps<T>) {
  const all: FilterOption<T | 'all'>[] = [{ id: 'all', label: allLabel }, ...options];
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78716C] mr-1">{label}</span>
      {all.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F77F00] ${
              active
                ? 'bg-[#0A0A0A] text-white'
                : 'bg-white text-[#44403C] border border-[#E9E9E9] hover:border-[#0A0A0A]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
