"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const Navbar = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const navLinks = ['Home', 'About', 'Practice areas', 'Legal advice', 'Journal', 'Contact'];

  return (
    <>
      <motion.nav
        initial={false}
        animate={{
          backgroundColor: isOpen ? "rgba(13, 31, 47, 1)" : (isScrolled ? "rgba(13, 31, 47, 0.8)" : "rgba(13, 31, 47, 0)"),
          backdropFilter: (isScrolled || isOpen) ? "blur(16px)" : "blur(0px)",
          borderBottomColor: (isScrolled || isOpen) ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0)",
        }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 w-full h-[64px] z-[70] flex items-center justify-between px-6 md:px-8 border-b"
      >
        {/* Left Cluster */}
        <div className="flex items-center">
          <div className="flex items-center gap-2">
            <span className="text-[16px] font-semibold text-white">Advocate Rakesh Kumar</span>
          </div>
        </div>

        {/* Center Nav Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item}
              href="#"
              className="text-[14px] font-normal text-white/85 hover:text-white transition-opacity tracking-[0.01em]"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Right Cluster */}
        <div className="flex items-center">
          <div className="flex items-center">
            <div className="w-9 h-9 rounded-full bg-[#c9a84c] flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <span className="hidden sm:inline text-[14px] font-medium text-white ml-2 whitespace-nowrap">+91 99909 64327</span>
          </div>

          <div className="hidden md:block w-[1px] h-5 bg-white/25 mx-6" />

          <button className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full border border-white/40 text-[13px] text-white hover:border-white transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            Send a message
          </button>

          {/* Mobile Menu Icon */}
          <button
            className="lg:hidden ml-4 text-white z-[80] relative"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={{ opacity: 0, x: '100%' }}
        animate={{
          opacity: isOpen ? 1 : 0,
          x: isOpen ? '0%' : '100%'
        }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-0 bg-[#0d1f2f] z-[60] lg:hidden flex flex-col items-center justify-center gap-8"
      >
        <button
          className="lg:hidden  top-8 right-8 ml-4 text-white z-[80] absolute"
          onClick={() => setIsOpen(!isOpen)}
        >

          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">

            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>

          </svg>
        </button>
        {navLinks.map((item) => (
          <Link
            key={item}
            href="#"
            onClick={() => setIsOpen(false)}
            className="text-[24px] font-serif italic font-bold text-white hover:text-[#c9a84c] transition-colors"
          >
            {item}
          </Link>
        ))}
        <div className="mt-8 flex flex-col items-center gap-4">
          <p className="text-[14px] text-white/60">+91 99909 64327</p>
          <button className="px-8 py-3 rounded-full bg-[#c9a84c] text-[14px] font-bold text-white shadow-lg">
            Free Consultation
          </button>
        </div>
      </motion.div>
    </>
  );
};

export default Navbar;

