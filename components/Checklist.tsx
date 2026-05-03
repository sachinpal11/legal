import React from 'react';

const ChecklistItem = ({ text }: { text: string }) => {
  return (
    <div className="flex items-center gap-3 mb-3 last:mb-0">
      <div className="flex-shrink-0 w-[18px] h-[18px]">
        <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="9" cy="9" r="8.25" stroke="#c9a84c" strokeWidth="1.5"/>
          <path d="M5.5 9L8 11.5L12.5 7" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <span className="font-sans font-semibold text-[14px] text-[#1a2e3b]">
        {text}
      </span>
    </div>
  );
};

export default ChecklistItem;
