import React from 'react';

interface BrandMarkProps {
  className?: string;
  variant?: 'lime' | 'dark' | 'light';
  title?: string;
}

/**
 * Custom A* orbital-ring & 6-point starburst monogram inspired by Anvesh's brand mark.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'h-8 w-8',
  variant = 'lime',
  title = 'Anvesh Rathore monogram',
}) => {
  const fill =
    variant === 'lime' ? '#C6FF33' : variant === 'dark' ? '#0C0C0E' : '#F4F4F0';

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      {/* Left spark ticks */}
      <path
        d="M21 43L27 48.5L29 46L23.5 40.5L21 43Z"
        fill={fill}
      />
      <path
        d="M29 35.5L31.5 42.5L34.5 41.5L32 34.5L29 35.5Z"
        fill={fill}
      />
      {/* Sharp stylized A */}
      <path
        d="M49.5 23L24 76L34.5 64L49.5 36.5L59.5 55L66.5 52.5L51.5 23H49.5Z"
        fill={fill}
      />
      <path
        d="M61 57.5L54.5 60.5L65 77.5L76.5 79L61 57.5Z"
        fill={fill}
      />
      {/* Tilted orbital swoosh */}
      <path
        d="M17.5 61.5C15.5 56 26.5 47.5 43.5 41.5C60.5 35.5 76.5 35.5 79 41C81.5 46.5 69.5 56 52.5 62C35.5 68 19.5 67 17.5 61.5ZM23.5 59C25 62 37.5 61 50.5 56.5C63.5 52 73 45.5 71.5 42.5C70 39.5 57.5 40.5 44.5 45C31.5 49.5 22 56 23.5 59Z"
        fill={fill}
      />
      {/* 6-point starburst */}
      <path
        d="M75.5 18L78 26L86 23L80 29L87 34.5L78.5 33.5L77 41.5L74.5 33.5L66.5 36.5L72.5 30.5L65.5 25L74 26L75.5 18Z"
        fill={fill}
      />
    </svg>
  );
};
