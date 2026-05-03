import React from 'react';
import StatsGrid from './StatsGrid';
import AchievementAccordion from './AchievementAccordion';
import AwardBadge from './AwardBadge';

const AchievementSection = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-12 overflow-hidden">
      {/* Row 1: Stats + Accordion */}
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start mb-16">
        {/* Left Column: Stats */}
        <div>
          <StatsGrid />
        </div>

        {/* Right Column: Headline + Accordion */}
        <div className="flex flex-col items-start">
          <h2 className="font-serif text-[36px] leading-[1.2] text-[#1a2e3b] max-w-[380px] mb-8">
            We feel very proud <br />
            <span 
              className="font-bold italic" 
              style={{ borderBottom: '2.5px solid #1a2e3b', paddingBottom: '3px' }}
            >
              for our achievement.
            </span>
          </h2>
          
          <AchievementAccordion />
        </div>
      </div>

      {/* Row 2: Awards Strip */}
      <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row items-center md:items-end gap-16 md:gap-0">
        {/* Left Text Block */}
        <div className="md:mr-16 shrink-0">
          <h3 className="font-serif text-[28px] text-[#1a2e3b] leading-[1.1]">
            <span className="block font-normal">Powerful</span>
            <span 
              className="inline-block font-bold italic" 
              style={{ borderBottom: '2px solid #1a2e3b', paddingBottom: '2px' }}
            >
              achievement
            </span>
          </h3>
        </div>

        {/* Right Badges Row */}
        <div className="flex flex-wrap justify-center md:justify-start items-center gap-8">
          <AwardBadge type="silver" text="2018 OFFICIAL SELECTION" />
          <AwardBadge type="gold" text="2018 GRAND BEST LAWYER" />
          <AwardBadge type="gold" text="RIVER EST. 2014" />
          <AwardBadge type="silver" text="RIVER EST. 2018" />
        </div>
      </div>
    </section>
  );
};

export default AchievementSection;
