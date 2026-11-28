import React from 'react';

interface IstravaLogoProps {
  inverted?: boolean;
  className?: string;
}

export const IstravaLogo: React.FC<IstravaLogoProps> = ({
  inverted = false,
  className = 'h-10 sm:h-12 md:h-14 max-w-[200px] sm:max-w-[240px]',
}) => {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <img
        src="/logo.svg"
        alt="Istrava"
        className={`w-auto object-contain transition-all duration-200 ${className} ${
          inverted ? 'brightness-0 invert' : ''
        }`}
      />
    </span>
  );
};
