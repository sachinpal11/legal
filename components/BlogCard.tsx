import React from 'react';
import Image from 'next/image';

interface BlogCardProps {
  title: string;
  image: string;
  date: string;
  likes: string;
}

const BlogCard = ({ title, image, date, likes }: BlogCardProps) => {
  return (
    <article className="bg-white border border-[#e5e7eb] rounded-[8px] overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.07)] transition-all duration-300 hover:shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
      {/* Image Block */}
      <div className="relative w-full h-[220px]">
        <Image 
          src={image} 
          alt={title} 
          fill 
          className="object-cover object-center"
        />
        {/* Lawyer Tag */}
        <div className="absolute top-3 right-3 bg-white px-[10px] py-[5px] rounded-[4px] z-10">
          <span className="font-sans text-[10px] font-semibold text-[#1a2e3b] tracking-[0.12em] uppercase">
            LAWYER
          </span>
        </div>
      </div>

      {/* Content Block */}
      <div className="p-5 flex flex-col">
        <h3 className="font-serif text-[18px] text-[#1a2e3b] leading-[1.4] mb-4 min-h-[50px]">
          {title}
        </h3>
        
        {/* Bottom Row */}
        <div className="flex items-center justify-between border-t border-gray-50 pt-4">
          <span className="font-sans text-[11px] font-normal text-[#9ca3af] tracking-[0.06em] uppercase">
            {date}
          </span>
          <div className="flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 20 20" fill="#e53e3e">
              <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
            </svg>
            <span className="font-sans text-[12px] font-medium text-[#6b7280]">
              {likes}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
