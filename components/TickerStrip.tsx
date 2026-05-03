import React from 'react';

const TickerStrip = () => {
  return (
    <div className="bg-[#f2ede7] flex items-center justify-center py-6 w-full">
      <div className="flex items-center">
        {/* Left Double Lines */}
        <div className="flex flex-col gap-[3px] mr-6">
          <div className="w-8 h-[1.5px] bg-[#c9a84c]" />
          <div className="w-8 h-[1.5px] bg-[#c9a84c]" />
        </div>

        {/* Center Text */}
        <p className="font-serif italic text-[18px] text-[#1a2e3b]">
          Committed to providing solutions for <span className="font-bold">commercial affairs</span>
        </p>

        {/* Right Double Lines */}
        <div className="flex flex-col gap-[3px] ml-6">
          <div className="w-8 h-[1.5px] bg-[#c9a84c]" />
          <div className="w-8 h-[1.5px] bg-[#c9a84c]" />
        </div>
      </div>
    </div>
  );
};

export default TickerStrip;
