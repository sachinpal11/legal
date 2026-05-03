import React from 'react';

interface CircularProgressProps {
  percentage: number;
  label: string;
}

const CircularProgress = ({ percentage, label }: CircularProgressProps) => {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center gap-3 group">
      <div className="relative w-16 h-16 shrink-0">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
          {/* Track */}
          <circle
            cx="32"
            cy="32"
            r={radius}
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-[#c9a84c]/25"
          />
          {/* Progress */}
          <circle
            cx="32"
            cy="32"
            r={radius}
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="text-[#c9a84c] transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-serif font-bold text-[16px] text-[#c9a84c]">
            {percentage}%
          </span>
        </div>
      </div>
      <p className="font-sans text-[13px] text-white leading-[1.4] max-w-[110px] font-normal">
        {label}
      </p>
    </div>
  );
};

export default CircularProgress;
