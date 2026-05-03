import React from 'react';
import Image from 'next/image';
import CircularProgress from './CircularProgress';
import TestimonialCard from './TestimonialCard';

const ExpertSection = () => {
  return (
    <section className="w-full grid grid-cols-1 pb-15 lg:grid-cols-2 h-auto lg:h-[420px] overflow-visible lg:overflow-hidden">
      {/* Left Panel: Expert Stats */}
      <div className="bg-[#0d1f2f] pl-6 pr-6 lg:pl-38  lg:pr-12 py-12 flex flex-col justify-center relative z-10">
        <p className="text-[#c9a84c] text-[12px] tracking-[0.06em] font-sans mb-3 uppercase font-normal">
          What we are expert
        </p>

        <h2 className="font-serif text-[34px] text-white leading-[1.2] max-w-[340px] mb-5">
          Advocate Rakesh Kumar<br />
          provides expert<br />
          <span
            className="italic font-bold"
            style={{ borderBottom: '2px solid white', paddingBottom: '2px' }}
          >
            legal advice.
          </span>
        </h2>

        <p className="font-sans text-[13px] font-normal text-white/60 leading-[1.7] max-w-[320px] mb-8">
          Dedicated to providing high-quality legal support and representation in Kirari Suleman Nagar and across Delhi.
        </p>

        <div className="flex flex-wrap items-center gap-8">
          <CircularProgress
            percentage={95}
            label="Successful case representation"
          />
          <CircularProgress
            percentage={94}
            label="Accurate legal documentation"
          />
        </div>

      </div>

      {/* Right Panel: Photography & Testimonial Card */}
      <div className="relative h-[420px] lg:h-full">
        {/* Main Photograph */}
        <Image
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Professional Legal Consultant"
          fill
          className="object-cover object-center"
          priority
        />

        {/* Floating Testimonial Card */}
        <div className="hidden lg:block">
          <TestimonialCard />
        </div>
      </div>
    </section>
  );
};

export default ExpertSection;
