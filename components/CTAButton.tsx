import React from 'react';

const CTAButton = () => {
  return (
    <button className="flex items-center gap-3 bg-white rounded-full pl-6 pr-2 py-2 text-[14px] font-medium text-[#111111] hover:bg-gray-100 transition-colors group h-[52px]">
      <span className="leading-none">Explore company</span>
      <span className="w-8 h-8 rounded-full bg-[#111111] flex items-center justify-center text-white transition-transform group-hover:translate-x-0.5">
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </span>
    </button>
  );
};

export default CTAButton;
