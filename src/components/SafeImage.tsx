import { useState } from 'react';
import { Citrus } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Anbu Sarbath',
  loading = 'lazy',
  fetchPriority = 'auto',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#1F282C] text-[#FBF8F1]/85 p-6 text-center ${className}`}
      >
        <Citrus className="w-8 h-8 text-[#7EE86A] mb-2" strokeWidth={1.6} aria-hidden="true" />
        <span className="font-display text-sm font-semibold">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
