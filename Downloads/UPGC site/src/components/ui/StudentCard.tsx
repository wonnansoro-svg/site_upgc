import React from 'react';

export interface BarcodeProps {
  seed: string;
  className?: string;
  color?: string;
}

/** Faux code-barres décoratif, stable pour une même graine. */
export const Barcode: React.FC<BarcodeProps> = ({ seed, className = '', color = 'currentColor' }) => {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  while (x < 200) {
    h = (h * 1103515245 + 12345) >>> 0;
    const w = 1 + (h % 4);
    const gap = 1 + ((h >> 4) % 3);
    bars.push({ x, w });
    x += w + gap;
  }
  return (
    <svg viewBox="0 0 200 40" preserveAspectRatio="none" className={className} aria-hidden="true">
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={0} width={b.w} height={40} fill={color} />
      ))}
    </svg>
  );
};

export interface StudentCardProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  barcodeSeed: string;
  barcodeColor?: string;
  footer?: React.ReactNode;
}

/** Carte au style « carte étudiant / billet » : coins arrondis, encoches, code-barres. */
export const StudentCard: React.FC<StudentCardProps> = ({
  className = '',
  style,
  children,
  barcodeSeed,
  barcodeColor,
  footer,
}) => (
  <div className={`relative rounded-[28px] overflow-hidden ${className}`} style={style}>
    {children}
    <div className="relative mx-6 border-t border-dashed border-current/30">
      <span className="absolute -left-9 -top-3 w-6 h-6 rounded-full bg-[var(--notch,#F7F5F2)]" aria-hidden="true" />
      <span className="absolute -right-9 -top-3 w-6 h-6 rounded-full bg-[var(--notch,#F7F5F2)]" aria-hidden="true" />
    </div>
    <div className="px-6 py-4 flex items-end justify-between gap-4">
      <Barcode seed={barcodeSeed} className="h-9 w-32 opacity-80" color={barcodeColor} />
      {footer}
    </div>
  </div>
);
