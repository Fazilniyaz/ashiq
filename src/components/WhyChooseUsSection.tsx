import React from 'react';
import { WHY_CHOOSE_US, STATS } from '../data/content';
import { Users, ClipboardCheck, Award, ShieldCheck } from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'teams':
        return <Users className="w-6 h-6 text-[#008a3e]" />;
      case 'checklists':
        return <ClipboardCheck className="w-6 h-6 text-[#008a3e]" />;
      case 'quality':
        return <Award className="w-6 h-6 text-[#008a3e]" />;
      case 'hygiene':
        return <ShieldCheck className="w-6 h-6 text-[#008a3e]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#008a3e]" />;
    }
  };

  return (
    <section id="why-us" className="py-20 md:py-24 px-6 md:px-16 bg-[#e9f0e6]">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#171d17] mb-4 tracking-tight">
            Why Choose Total FMC
          </h2>
          <p className="text-base md:text-lg text-[#3e4a3e]">
            Committed to excellence in every detail of facilities management.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.id}
              id={`why-card-${item.id}`}
              className="bg-white p-7 rounded-2xl shadow-sm border-t-2 border-[#008a3e] hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-start group"
            >
              <div className="w-12 h-12 rounded-full bg-[#eff6eb] flex items-center justify-center text-[#008a3e] mb-5 group-hover:bg-[#008a3e] group-hover:text-white transition-colors duration-200">
                {getIcon(item.id)}
              </div>
              <h3 className="font-bold text-base md:text-[17px] text-[#333333] mb-2 leading-snug group-hover:text-[#008a3e] transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-[#3e4a3e] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Supporting Metric Ribbon */}
        <div className="mt-14 max-w-5xl mx-auto bg-white/70 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-[#bdcabb]/40 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="text-2xl md:text-3xl font-extrabold text-[#008a3e]">
                {stat.value}
              </span>
              <span className="text-xs md:text-sm text-[#3e4a3e] font-medium mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
