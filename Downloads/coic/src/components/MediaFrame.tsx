import { useState } from 'react';
import { COIC_IMAGES, ImageKey } from '../lib/images';

interface MediaFrameProps {
  imageKey: ImageKey;
  alt: string;
  className?: string;
  eager?: boolean;
  caption?: string;
}

export function MediaFrame({
  imageKey,
  alt,
  className = 'w-full h-full object-cover',
  eager = false,
  caption,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (imageKey === 'none' || failed) {
    return (
      <figure className="w-full h-full flex flex-col">
        <div
          className="w-full h-full min-h-[180px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1B4332] via-[#1D2D44] to-[#122E22] text-white"
          role="img"
          aria-label={alt}
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-[#BC6C25] mb-3"
            aria-hidden="true"
          >
            <path d="M12 2C9.5 2 7.5 4 7.5 6.5c0 .7.2 1.4.5 2-2.3.5-4 2.5-4 5 0 2.8 2.2 5 5 5h6c2.8 0 5-2.2 5-5 0-2.5-1.7-4.5-4-5 .3-.6.5-1.3.5-2C16.5 4 14.5 2 12 2Z" />
            <path d="M12 18.5V22" />
          </svg>
          <span className="font-display text-sm font-semibold tracking-wide">COIC SA</span>
          <span className="text-xs text-white/75 mt-1 max-w-xs">{alt}</span>
        </div>
        {caption && (
          <figcaption className="text-xs text-[#1D2D44]/70 mt-2 italic">{caption}</figcaption>
        )}
      </figure>
    );
  }

  const src = COIC_IMAGES[imageKey];

  return (
    <figure className="w-full h-full flex flex-col">
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
      {caption && (
        <figcaption className="text-xs text-[#1D2D44]/70 mt-2.5">{caption}</figcaption>
      )}
    </figure>
  );
}
