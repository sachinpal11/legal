import React from 'react';
import Image from 'next/image';

interface PracticeCardProps {
  title: string;
  image: string;
  icon: React.ReactNode;
}

const PracticeCard = ({ title, image, icon }: PracticeCardProps) => {
  return (
    <div className="relative w-[280px] h-[380px] rounded-[8px] overflow-hidden group shrink-0">
      {/* Background Image */}
      <Image 
        src={image} 
        alt={title} 
        fill 
        className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
      />
      
      {/* Dark Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-[rgba(10,25,40,0.15)] via-[rgba(10,25,40,0.25)] to-[rgba(10,25,40,0.85)]"
      />

      {/* Icon (Top-Left) */}
      <div className="absolute top-5 left-5 w-8 h-8 text-white opacity-90">
        {icon}
      </div>

      {/* Bottom Content Row */}
      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
        <h3 className="font-serif italic text-[18px] text-white leading-[1.3] max-w-[160px]">
          {title}
        </h3>
        
        {/* Arrow Circle Button */}
        <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-[#0d1f2f] transition-all duration-300 hover:bg-white/90 hover:scale-105 shadow-lg">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default PracticeCard;
