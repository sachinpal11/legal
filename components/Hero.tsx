import React from 'react';
import CTAButton from './CTAButton';

const Hero = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-[60%_center] md:bg-[55%_center] bg-no-repeat"
        style={{
          backgroundImage: "url('/hero-lawyer.png')"
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          //make this lighter make it for mobile more
          background: 'linear-gradient(to bottom, rgba(10,22,35,0.3) 0%, rgba(10,22,35,0.4) 100%), linear-gradient(to right, rgba(10, 22, 35, 0.27) 0%, rgba(10, 22, 35, 0.19) 15%, rgba(10,22,35,0.025) 40%)'
        }}
      />

      {/* Desktop-only Gradient Overlay (preserved) */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background: 'linear-gradient(to right, rgba(10,22,35,0.88) 0%, rgba(10,22,35,0.55) 25%, rgba(10,22,35,0.05) 50%)'
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 flex items-center h-full px-6 md:pl-16 w-full max-w-4xl">
        <div className="flex flex-col w-full">
          {/* Gold Label */}
          <div className="mb-6">
            <p className="text-[13px] font-normal text-[#c9a84c] mb-1 uppercase tracking-wider">
              Legal Services in Delhi
            </p>
            <div className="w-20 h-[1.5px] bg-[#c9a84c]" />
          </div>

          {/* Hero Headline */}
          <h1 className="font-serif text-[clamp(40px,10vw,68px)] md:text-[clamp(48px,6vw,68px)] leading-[1.1] md:leading-[1.08] text-white mb-8 md:mb-10">
            <span className="block font-normal">Advocate</span>
            <span className="block font-bold italic">
              Rakesh Kumar
            </span>
          </h1>


          {/* CTA Button */}
          <div className="flex justify-start">
            <CTAButton />
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-6 md:left-16 flex items-center gap-4">
        <span className="font-mono text-[11px] text-white/50 tabular-nums">01</span>
        <div className="w-[40px] md:w-[60px] h-[1.5px] bg-white" />
        <span className="font-mono text-[11px] text-white/50 tabular-nums">02</span>
        <div className="w-2 md:w-4" />
        <span className="font-mono text-[11px] text-white/50 tabular-nums">03</span>
      </div>
    </section>
  );
};

export default Hero;
