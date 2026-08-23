import React from 'react';
import { CORE_SERVICES } from '../data/content';
import { ServiceItem } from '../types';
import { CheckCircle2, Sparkles, ArrowRight, Brush, Sparkle } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onQuickQuote: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onQuickQuote,
}) => {
  return (
    <section id="services" className="py-20 md:py-28 px-6 md:px-16 bg-[#e9f0e6] relative">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#eff6eb] text-[#006b2e] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#008a3e]" />
            What We Do
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#171d17] mb-4 tracking-tight">
            Our Core Services
          </h2>
          <p className="text-base md:text-lg text-[#3e4a3e] leading-relaxed">
            Comprehensive facilities management solutions tailored to maintain hygienic excellence in your environment.
          </p>
        </div>

        {/* 2-Column Grid matching exactly */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {CORE_SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.05)] border-t-4 border-[#008a3e] hover:shadow-[0_16px_40px_rgba(0,138,62,0.12)] transition-all duration-300 group flex flex-col h-full"
            >
              {/* Image banner with icon badge */}
              <div className="h-64 relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#008a3e]/15 group-hover:bg-[#008a3e]/5 transition-colors duration-300" />
                
                {/* Floating Icon Badge */}
                <div className="absolute top-4 right-4 z-20 bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-md border border-[#eff6eb]">
                  {service.id === 'housekeeping' ? (
                    <Brush className="w-6 h-6 text-[#008a3e]" />
                  ) : (
                    <Sparkle className="w-6 h-6 text-[#008a3e]" />
                  )}
                </div>
              </div>

              {/* Body Content */}
              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-[#171d17] mb-3 group-hover:text-[#008a3e] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-base text-[#3e4a3e] leading-relaxed mb-6 font-normal">
                    {service.description}
                  </p>

                  {/* Checklist items with green checkmarks */}
                  <ul className="space-y-3.5 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#4ade80] shrink-0" />
                        <span className="text-base text-[#333333] font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-[#eff6eb] flex items-center justify-between gap-4">
                  <button
                    id={`btn-details-${service.id}`}
                    onClick={() => onSelectService(service)}
                    className="text-sm font-semibold text-[#008a3e] hover:text-[#006b2e] flex items-center gap-1.5 group/btn cursor-pointer py-2"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>

                  <button
                    id={`btn-quote-${service.id}`}
                    onClick={() => onQuickQuote(service.title)}
                    className="text-xs font-semibold bg-[#eff6eb] hover:bg-[#008a3e] text-[#008a3e] hover:text-white px-4 py-2 rounded-full transition-all duration-200 cursor-pointer"
                  >
                    Request Proposal
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
