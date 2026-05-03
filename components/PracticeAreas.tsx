"use client";
import React, { useState } from 'react';
import PracticeCard from './PracticeCard';

const PracticeAreas = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const cards = [
    {
      title: "Legal Consultation",
      image: "/practice-1.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
          <circle cx="10" cy="13" r="3" />
          <path d="m12 15 3 3" />
        </svg>
      )
    },
    {
      title: "Case Representation",
      image: "/practice-2.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          <path d="M12 14v-2" />
          <path d="M9 14v-2" />
        </svg>
      )
    },
    {
      title: "Legal Documentation",
      image: "/practice-3.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
          <circle cx="12" cy="10" r="2" />
        </svg>
      )
    },
    {
      title: "Advisory Services",
      image: "/about-lawyer.png",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        </svg>
      )
    }
  ];


  const nextSlide = () => {
    if (currentIndex < cards.length - 2) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  return (
    <section className="relative bg-[#0d1f2f] py-16 overflow-hidden">
      {/* Ghost Watermark */}
      <div className="absolute bottom-0 left-0 whitespace-nowrap pointer-events-none z-0 opacity-5 select-none">
        <span className="font-serif font-bold text-[120px] text-white uppercase tracking-tighter">
          Consultation Representation Documentation Advisory
        </span>
      </div>


      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-0 items-start relative z-10">

        {/* Left Column */}
        <div className="pt-12 flex flex-col items-start bg-[#0d1f2f] z-20">
          <p className="text-[#c9a84c] text-[12px] tracking-[0.05em] font-normal mb-4 uppercase">
            Areas of practice
          </p>

          <h2 className="text-white font-serif text-[36px] leading-[1.25] max-w-[260px] mb-12">
            Different case, <br />
            need <span className="italic font-bold" style={{ borderBottom: '2px solid white', paddingBottom: '2px' }}>different</span><br />
            <span className="italic font-bold" style={{ borderBottom: '2px solid white', paddingBottom: '2px' }}>services.</span>
          </h2>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`w-10 h-10 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-white transition-colors hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              disabled={currentIndex >= cards.length - 2}
              className={`w-10 h-10 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-white transition-colors hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Column: Carousel Container */}
        <div className="relative overflow-hidden pt-12 lg:pt-0">
          <div
            className="flex gap-4 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 296}px)` }}
          >
            {cards.map((card, index) => (
              <PracticeCard key={index} {...card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;

