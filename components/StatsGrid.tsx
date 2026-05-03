import React from 'react';

const StatsGrid = () => {
  const stats = [
    { number: "86%", label: "Cases solved" },
    { number: "350", label: "Happy clients" },
    { number: "59+", label: "Award winning" },
    { number: "100%", label: "Success chance" },
  ];

  return (
    <div className="relative w-full max-w-[420px] mx-auto lg:mx-0">
      <div className="relative z-10 bg-[#f7f7f7] rounded-[8px] overflow-hidden border border-gray-100">
        <div className="grid grid-cols-2 divide-x divide-y divide-gray-200">
          {stats.map((stat, i) => (
            <div key={i} className="p-9 flex flex-col items-start justify-center min-h-[140px]">
              <span className="font-serif text-[52px] text-[#1a2e3b] leading-none tracking-tight">
                {stat.number}
              </span>
              <span className="font-sans text-[13px] text-[#6b7280] mt-2 font-normal tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Dot Grid Decoration */}
      <div 
        className="absolute -bottom-5 -right-5 grid gap-2 pointer-events-none z-0" 
        style={{ gridTemplateColumns: 'repeat(7, 1fr)' }}
      >
        {Array.from({ length: 49 }).map((_, i) => (
          <div 
            key={i} 
            className="w-[3px] h-[3px] rounded-full bg-[#c9a84c] opacity-20" 
          />
        ))}
      </div>
    </div>
  );
};

export default StatsGrid;
