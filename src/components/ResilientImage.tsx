import { useState } from 'react';
import { ArchEmblem } from './BrandMark';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'eager',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F1E9E0] text-[#30242B] border border-[#30242B]/10 p-6 text-center ${className}`}
      >
        <ArchEmblem tone="dark" className="w-10 h-10 mb-3 opacity-80" />
        <span className="font-display text-lg tracking-wide">
          {fallbackTitle || 'NŌLEVA Residence'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
