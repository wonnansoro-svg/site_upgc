import React from 'react';
import { ArrowRight } from 'lucide-react';

export interface PillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'accent' | 'green' | 'dark' | 'light' | 'ghost' | 'ghostLight';
  size?: 'sm' | 'md' | 'lg';
  arrow?: boolean;
  href?: string;
}

const VARIANTS: Record<NonNullable<PillButtonProps['variant']>, string> = {
  accent: 'bg-[#F77F00] text-[#12100E] hover:bg-[#FF9A2E]',
  green: 'bg-[#00703C] text-white hover:bg-[#009E60]',
  dark: 'bg-[#0A0A0A] text-white hover:bg-[#1C1917]',
  light: 'bg-white text-[#0A0A0A] hover:bg-[#F7F5F2]',
  ghost: 'border border-[#0A0A0A]/20 text-[#0A0A0A] hover:border-[#0A0A0A]',
  ghostLight: 'border border-white/30 text-white hover:border-white',
};

const SIZES: Record<NonNullable<PillButtonProps['size']>, string> = {
  sm: 'text-xs px-4 py-2',
  md: 'text-sm px-5 py-2.5',
  lg: 'text-base px-7 py-3.5',
};

export const PillButton: React.FC<PillButtonProps> = ({
  variant = 'accent',
  size = 'md',
  arrow = false,
  className = '',
  children,
  href,
  ...rest
}) => {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F77F00] disabled:opacity-40 disabled:pointer-events-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      )}
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  );
};
