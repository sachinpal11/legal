import React from 'react';
import Image from 'next/image';

const TestimonialCard = () => {
  return (
    <div className="absolute left-[-60px] top-1/2 -translate-y-1/2 z-20 w-[280px] bg-white rounded-[12px] p-6 shadow-[0_8px_40px_rgba(0,0,0,0.15)]">
      {/* Testimonial Text */}
      <h4 className="font-sans font-semibold text-[15px] text-[#1a2e3b] leading-[1.5] mb-4">
        Making sure that our clients are fully protected in every{' '}
        <span 
          className="italic font-bold" 
          style={{ borderBottom: '2px solid #1a2e3b', paddingBottom: '1px' }}
        >
          step of process.
        </span>
      </h4>

      {/* Reviewer Row */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
          <Image 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop" 
            alt="Matthew taylor" 
            fill 
            className="object-cover"
          />
        </div>
        
        {/* Info */}
        <div className="flex flex-col">
          <span className="font-sans text-[14px] font-bold text-[#1a2e3b] leading-none">
            Matthew taylor
          </span>
          <div className="flex items-center gap-0.5 mt-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-[#c9a84c]">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
