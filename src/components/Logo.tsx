import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  iconOnly?: boolean;
  light?: boolean;
}

export default function Logo({ className = '', size = 'md', iconOnly = false, light = false }: LogoProps) {
  const iconSizeClass = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  }[size];

  const textSizeClass = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-[1.35rem]',
  }[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official Hoang Long Geometric House Logo - High Fidelity Vector SVG */}
      <div className="relative shrink-0">
        <svg
          className={`${iconSizeClass} transition-all duration-300 group-hover:scale-105`}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Saffron Gold unified House Frame / Roof & Outer Pillars */}
          <path
            d="M 50,15 L 84,41 L 84,44 L 80,44 L 80,75 L 72,75 L 72,41 L 50,24.5 L 28,41 L 28,75 L 20,75 L 20,44 L 16,44 L 16,41 Z"
            fill="#E5AC3C"
            className="transition-all duration-300"
          />

          {/* Yellow/Gold Inner Columns and Crossbars of the double "H" structure */}
          {/* Pillar 2 (Inner Left Column) */}
          <rect x="33" y="41" width="8" height="34" fill="#E5AC3C" />
          
          {/* Left Crossbar connecting Column 1 and Column 2 to complete the left "H" */}
          <rect x="28" y="52" width="5" height="6" fill="#E5AC3C" />

          {/* Pillar 4 (Inner Right Column) */}
          <rect x="59" y="41" width="8" height="34" fill="#E5AC3C" />

          {/* Right Crossbar connecting Column 4 and Column 5 to complete the right "H" */}
          <rect x="67" y="52" width="5" height="6" fill="#E5AC3C" />

          {/* Official Red "L" (Brand Red-Orange Accent) overlapping the right side precisely */}
          <path
            d="M 46,41 L 54,41 L 54,65 L 80,65 L 80,75 L 46,75 Z"
            fill="#EE3E2D"
            className="transition-all duration-300"
          />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex flex-col leading-none">
          <span 
            className={`font-sans font-extrabold tracking-tight ${textSizeClass} ${
              light ? 'text-white' : 'text-slate-900'
            }`}
          >
            HOANG LONG JSC
          </span>
          <span className="font-sans text-[9px] tracking-[0.25em] font-semibold text-gray-400 mt-1 uppercase">
            
          </span>
        </div>
      )}
    </div>
  );
}

