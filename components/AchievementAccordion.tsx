"use client";
import React, { useState } from 'react';

const AchievementAccordion = () => {
  const [openItem, setOpenItem] = useState(0);

  const items = [
    {
      title: "You deserve time to recover",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
    },
    {
      title: "Don't settle for less than you deserve",
      content: "Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum."
    },
    {
      title: "Experience you can trust",
      content: "Sed non mauris vitae erat consequat auctor eu in elit. Class aptent taciti sociosqu ad litora torquent per conubia nostra."
    }
  ];

  return (
    <div className="w-full max-w-[400px]">
      <div className="flex flex-col">
        {items.map((item, index) => (
          <div key={index} className="border-t border-gray-200 last:border-b">
            <button
              onClick={() => setOpenItem(openItem === index ? -1 : index)}
              className="w-full py-5 flex items-center justify-between group focus:outline-none"
            >
              <span className={`font-sans text-[15px] font-bold text-[#1a2e3b] tracking-wide transition-colors ${openItem === index ? 'text-[#c9a84c]' : 'group-hover:text-[#c9a84c]'}`}>
                {item.title}
              </span>
              <span className="text-[#1a2e3b] transition-transform duration-300">
                {openItem === index ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m18 15-6-6-6 6" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                )}
              </span>
            </button>
            <div 
              className={`overflow-hidden transition-all duration-300 ease-in-out ${openItem === index ? 'max-h-40 pb-5' : 'max-h-0'}`}
            >
              <p className="font-sans text-[14px] text-[#6b7280] leading-[1.7] max-w-[340px]">
                {item.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementAccordion;
