import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#111010] border border-[#D6B45C]/25 p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#D6B45C] mb-3" strokeWidth={1.25} aria-hidden="true" />
        <p className="font-serif text-lg text-[#F8F2E6]">{fallbackTitle || 'Kumkum Make Over'}</p>
        <p className="text-xs text-[#B8B1A5] mt-1">Portfolio Visual</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
