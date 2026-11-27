import React, { useState } from 'react';

interface ImageFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
  caption?: string;
}

export const ImageFrame: React.FC<ImageFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
  caption,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[var(--surface-subtle)] ${className}`}>
      <div className={`relative w-full overflow-hidden ${aspectClassName}`}>
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${imgClassName}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between border-t border-b border-[var(--line)] bg-[var(--surface-subtle)] p-6 text-[var(--text-primary)]">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>Asset plate</span>
              <span>Unavailable</span>
            </div>
            <p className="max-w-sm text-lg font-medium text-[var(--text-muted)]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
