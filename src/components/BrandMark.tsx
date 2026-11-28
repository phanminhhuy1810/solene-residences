import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark' | 'gold';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'dark',
  showWordmark = true,
  size = 'md',
  className = '',
}) => {
  const strokeColor =
    variant === 'light'
      ? '#F6F3EC'
      : variant === 'gold'
        ? '#C8A97E'
        : '#12352C';

  const textColor =
    variant === 'light'
      ? 'text-[#F6F3EC]'
      : variant === 'gold'
        ? 'text-[#C8A97E]'
        : 'text-[#12352C]';

  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 38 : 30;
  const wordSize =
    size === 'sm'
      ? 'text-lg tracking-[0.06em]'
      : size === 'lg'
        ? 'text-2xl tracking-[0.08em]'
        : 'text-xl tracking-[0.06em]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer Architectural Arch */}
        <path
          d="M7 35V18C7 10.82 12.82 5 20 5C27.18 5 33 10.82 33 18V35"
          stroke={strokeColor}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Inner Sanctuary Arch */}
        <path
          d="M14 35V20C14 16.686 16.686 14 20 14C23.314 14 26 16.686 26 20V35"
          stroke="#C8A97E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Base horizon line */}
        <line
          x1="4"
          y1="35"
          x2="36"
          y2="35"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-serif-editorial font-semibold lowercase leading-none ${wordSize} ${textColor}`}
        >
          solène
        </span>
      )}
    </span>
  );
};
