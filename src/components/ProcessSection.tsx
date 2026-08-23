import React from 'react';
import { PROCESS_STEPS } from '../data/content';

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      className="py-20 md:py-28 px-6 md:px-16 bg-white border-t border-[#eff6eb] relative"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#171d17] mb-4 tracking-tight">
            Our Process
          </h2>
          <p className="text-base md:text-lg text-[#3e4a3e]">
            A systematic approach to delivering exceptional results.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical central connector line on desktop */}
          <div className="absolute left-1/2 top-4 bottom-8 w-0.5 bg-[#e4eae0] hidden md:block transform -translate-x-1/2" />

          <div className="space-y-12 md:space-y-16">
            {PROCESS_STEPS.map((step) => {
              const isEven = step.step % 2 === 0;

              return (
                <div
                  key={step.step}
                  id={`process-step-${step.step}`}
                  className={`flex flex-col md:flex-row items-center justify-between w-full relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Block */}
                  <div
                    className={`md:w-5/12 text-center ${
                      isEven ? 'md:text-left md:pl-12' : 'md:text-right md:pr-12'
                    }`}
                  >
                    <div className="bg-[#eff6eb]/50 md:bg-transparent p-5 md:p-0 rounded-2xl border md:border-0 border-[#e4eae0]">
                      <span className="md:hidden inline-block text-xs font-bold text-[#008a3e] uppercase tracking-wider mb-1">
                        Step 0{step.step}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-[#171d17] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-base text-[#3e4a3e] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Circular Step Badge in Center */}
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#008a3e] text-white flex items-center justify-center shrink-0 relative z-10 font-bold text-xl md:text-2xl shadow-[0_8px_16px_rgba(0,138,62,0.25)] my-4 md:my-0 mx-auto md:mx-0 ring-4 ring-white">
                    {step.step}
                  </div>

                  {/* Spacer for opposite column */}
                  <div className="hidden md:block md:w-5/12" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
