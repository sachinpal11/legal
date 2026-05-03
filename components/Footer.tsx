import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#0d1f2f] w-full text-white font-sans">

      {/* BAND 1: CTA BANNER STRIP */}
      <div className="border-b border-white/10" style={{ background: '#0f2235' }}>
        <div className="max-w-[1100px] mx-auto px-6 md:px-12 h-auto py-8 md:py-0 md:h-[100px] flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
          <div className="relative flex items-center gap-6">
            {/* Ghost Gavel Watermark */}
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 pointer-events-none z-0">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ opacity: 0.06 }} className="-rotate-[35deg]">
                <rect x="10" y="30" width="45" height="14" rx="4" fill="white" />
                <rect x="48" y="10" width="12" height="36" rx="3" fill="white" />
              </svg>
            </div>
            {/* CTA Headline */}
            <h2 className="relative z-10 font-sans text-[22px] md:text-[26px] text-white font-normal leading-[1.3] text-center md:text-left">
              Contact us today for a{' '}
              <span
                className="font-serif italic font-bold"
                style={{ borderBottom: '2px solid white', paddingBottom: '2px' }}
              >
                free case evaluation?
              </span>
            </h2>
          </div>

          {/* CTA Button */}
          <button className="flex items-center gap-4 bg-white rounded-full pl-6 pr-2 h-12 hover:bg-white/92 transition-all duration-300 flex-shrink-0 group">
            <span className="font-sans text-[14px] font-medium text-[#1a2e3b]">Free consultation</span>
            <span className="w-9 h-9 rounded-full bg-[#1a2e3b] flex items-center justify-center flex-shrink-0">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* BAND 2: FOOTER BODY */}
      <div className="border-b border-white/10 py-12 md:py-16">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[200px_1fr_180px_180px] gap-12 lg:gap-[48px] items-start">

            {/* Column 1: Logo */}
            <div className="flex items-center gap-2">

              <span className="text-[18px] font-semibold tracking-tight">Advocate Rakesh Kumar</span>
            </div>

            {/* Column 2: Description */}
            <div className="max-w-[220px]">
              <p className="text-[14px] text-white/60 leading-[1.7]">
                Providing accessible and inclusive legal services in Delhi with a commitment to excellence for all{' '}
                <span
                  className="font-serif italic font-bold text-white/80"
                  style={{ borderBottom: '1.5px solid rgba(255,255,255,0.6)', paddingBottom: '1px' }}
                >
                  clients
                </span>.
              </p>
            </div>

            {/* Column 3: Landmark */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <h3 className="text-[14px] font-semibold uppercase tracking-wider">Landmark</h3>
              </div>
              <p className="text-[13px] text-white/60 leading-[1.7]">
                C-213, 2nd Floor, Gaurishankar Enclave 2,<br />
                Kirari Suleman Nagar, Delhi - 110086
              </p>
            </div>

            {/* Column 4: Contact */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <h3 className="text-[14px] font-semibold uppercase tracking-wider">Contact</h3>
              </div>
              <div className="flex flex-col gap-1 text-[13px]">
                <span className="text-white/60">+91 99909 64327</span>
                <a href="mailto:rakesh.legal@gmail.com" className="text-white underline font-medium hover:text-white/80 transition-colors">
                  rakesh.legal@gmail.com
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* BAND 3: BOTTOM NAVIGATION BAR */}
      <div style={{ background: '#0a1a28' }} className="py-5">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-8 gap-y-2">
            {['Home', 'About', 'Practice areas', 'Legal advice', 'Journal', 'Contact'].map((link) => (

              <a key={link} href="#" className="text-[13px] text-white/50 hover:text-white/80 transition-colors">
                {link}
              </a>
            ))}
          </div>
          <p className="text-[12px] text-white/50 text-center md:text-right">
            © 2026 This Website is Powered by <span className="text-white font-bold">Sachin</span>
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
