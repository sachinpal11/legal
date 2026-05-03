import React from 'react';

interface AwardBadgeProps {
  type: 'gold' | 'silver';
  text: string;
}

const AwardBadge = ({ type, text }: AwardBadgeProps) => {
  const color = type === 'gold' ? '#c9a84c' : '#a8a8a8';
  
  return (
    <div className="w-[100px] h-[100px] flex items-center justify-center shrink-0">
      <svg width="90" height="90" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Laurel Wreath */}
        <path d="M30 75C20 65 15 50 15 35M70 75C80 65 85 50 85 35" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M15 35C15 25 20 20 25 15M85 35C85 25 80 20 75 15" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        {/* Decorative Leaves */}
        <path d="M18 45L12 40M18 55L12 50M18 65L12 60M82 45L88 40M82 55L88 50M82 65L88 60" stroke={color} strokeWidth="1.5"/>
        
        {/* Central Content */}
        <circle cx="50" cy="45" r="32" stroke={color} strokeWidth="1" strokeDasharray="2 2" opacity="0.4"/>
        
        <foreignObject x="22" y="25" width="56" height="40">
          <div className="h-full flex items-center justify-center text-center">
            <p 
              className="font-sans text-[8px] font-bold uppercase leading-tight tracking-tighter"
              style={{ color }}
            >
              {text}
            </p>
          </div>
        </foreignObject>
      </svg>
    </div>
  );
};

export default AwardBadge;
