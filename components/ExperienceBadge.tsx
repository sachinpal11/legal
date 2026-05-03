import React from 'react';

const ExperienceBadge = () => {
  return (
    <div
      className="absolute z-20 w-[240px] bg-white rounded-lg shadow-xl px-6 py-5 overflow-hidden left-0 md:left-[-80px]"
      style={{ bottom: '20px' }}
    >
      {/* Background Golden Circle */}
      <div className="absolute -top-10 -left-10 w-[140px] h-[140px] rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8962e] opacity-90" />

      {/* Content */}
      <p className="relative z-10 font-serif italic text-[18px] text-[#1a2e3b] leading-snug">
        <span className="font-bold text-[28px]">8</span> years of experience
      </p>
    </div>
  );
};

export default ExperienceBadge;