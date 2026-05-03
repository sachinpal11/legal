import React from 'react';
import Image from 'next/image';
import ExperienceBadge from './ExperienceBadge';
import ChecklistItem from './Checklist';

const AboutSection = () => {
  return (
    <section className="bg-white py-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Left Column: Photo + Badge */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative">
            <div className="w-[340px] h-[420px] relative rounded-[4px] overflow-hidden">
              <Image
                src="/about-lawyer.png"
                alt="Professional Lawyer"
                fill
                className="object-cover"
              />
            </div>
            <ExperienceBadge />
          </div>
        </div>

        {/* Right Column: Content Stack */}
        <div className="flex flex-col items-start">
          {/* Courthouse Icon */}
          <div className="mb-4">
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 16L22 4L40 16" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7 16V36" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M17 16V36" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M27 16V36" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M37 16V36" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 36H42" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 40H42" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Headline */}
          <h2 className="font-serif text-[38px] leading-[1.2] text-[#1a2e3b] max-w-[400px] mb-5">
            Dedicated advocate for <br />
            <span
              className="font-bold italic"
              style={{ borderBottom: '2.5px solid #1a2e3b', paddingBottom: '3px' }}
            >
              justice in Delhi.
            </span>
          </h2>

          {/* Body Paragraph */}
          <p className="font-sans text-[14px] text-[#6b7280] leading-[1.7] max-w-[320px] mb-6">
            Advocate Rakesh Kumar provides accessible and inclusive legal support.
            We are proud to be an LGBTQ+ friendly practice committed to client equality.
          </p>

          {/* Checklist */}
          <div className="mb-8">
            <ChecklistItem text="Expert legal representation & advisory." />
            <ChecklistItem text="Professional legal documentation services." />
          </div>

          {/* CTA Row */}
          <div className="flex flex-wrap items-center gap-8">
            <button className="flex items-center justify-between gap-6 bg-[#1a2e3b] rounded-full pl-8 pr-2 h-[52px] w-full sm:w-[200px] text-[14px] font-medium text-white hover:bg-[#243d4f] transition-all group">
              <span>Our Services</span>
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>


            <div className="flex items-center gap-3">
              <div className="w-[18px] h-[18px]">
                <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <span className="font-sans text-[14px] font-medium text-[#1a2e3b]">+91 99909 64327</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
