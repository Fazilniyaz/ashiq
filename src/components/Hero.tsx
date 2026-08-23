import React from 'react';
import { HERO_DATA } from '../data/content';
import { ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onQuoteClick: () => void;
  onServicesClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onQuoteClick, onServicesClick }) => {
  return (
    <section
      id="home"
      className="max-w-[1280px] mx-auto px-6 md:px-16 pt-16 md:pt-24 pb-16 md:pb-24 grid md:grid-cols-2 gap-12 md:gap-16 items-center"
    >
      {/* Left Column: Hero Text & CTAs */}
      <div className="flex flex-col gap-6 text-left">
        {/* Quality pill badge */}
        <div className="inline-flex items-center gap-2 bg-[#eff6eb] border border-[#bdcabb]/60 rounded-full px-4 py-1.5 w-fit shadow-xs">
          <Sparkles className="w-4 h-4 text-[#008a3e]" />
          <span className="text-xs font-semibold text-[#006b2e] tracking-wide uppercase">
            Premium Commercial Facility Solutions
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#171d17] leading-[1.15] tracking-tight">
          {HERO_DATA.titlePrimary}
          <br />
          <span className="text-[#008a3e]">{HERO_DATA.titleSecondary}</span>
        </h1>

        <p className="text-lg md:text-xl text-[#3e4a3e] leading-relaxed max-w-xl font-normal">
          {HERO_DATA.description}
        </p>

        {/* Feature quick checklist */}
        <div className="grid grid-cols-2 gap-3 pt-1 pb-1">
          <div className="flex items-center gap-2 text-sm font-medium text-[#333333]">
            <CheckCircle2 className="w-4 h-4 text-[#4ade80]" />
            <span>Uniformed & Trained Staff</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#333333]">
            <CheckCircle2 className="w-4 h-4 text-[#4ade80]" />
            <span>Eco-Friendly Disinfectants</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#333333]">
            <CheckCircle2 className="w-4 h-4 text-[#4ade80]" />
            <span>Rigorous Quality Audits</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#333333]">
            <CheckCircle2 className="w-4 h-4 text-[#4ade80]" />
            <span>Tailored Facility SLAs</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mt-2">
          <button
            id="hero-quote-btn"
            onClick={onQuoteClick}
            className="bg-[#008a3e] hover:bg-[#006b2e] active:scale-98 text-white px-8 py-4 rounded-full font-semibold text-base transition-all duration-200 shadow-[0_8px_20px_rgba(0,138,62,0.25)] hover:shadow-[0_12px_24px_rgba(0,138,62,0.35)] cursor-pointer"
          >
            Get a Free Quote
          </button>
          <button
            id="hero-services-btn"
            onClick={onServicesClick}
            className="border-2 border-[#008a3e] text-[#008a3e] hover:bg-[#eff6eb] active:scale-98 px-8 py-4 rounded-full font-semibold text-base transition-all duration-200 cursor-pointer"
          >
            Our Services
          </button>
        </div>
      </div>

      {/* Right Column: Hero Image with Frame and Badges */}
      <div className="relative">
        <div className="relative h-[380px] sm:h-[460px] md:h-[540px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,107,46,0.12)] border border-[#eff6eb]">
          <img
            id="hero-main-img"
            src={HERO_DATA.heroImage}
            alt="Modern clean corporate office lobby"
            className="w-full h-full object-cover object-center transform hover:scale-102 transition-transform duration-700 ease-out"
            loading="eager"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#006d30]/20 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Floating Confidence Badge */}
        <div className="absolute -bottom-6 -left-4 sm:bottom-6 sm:left-6 bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.08)] border border-[#e4eae0] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#eff6eb] flex items-center justify-center text-[#008a3e]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#008a3e] uppercase tracking-wider">Certified Hygiene</p>
            <p className="text-sm font-bold text-[#171d17]">100% Quality Assured</p>
          </div>
        </div>
      </div>
    </section>
  );
};
