import React, { useState } from 'react';
import { WHO_WE_SERVE } from '../data/content';
import { Building2, Building, Home, Store, Landmark, PlusCircle, CheckCircle2, ChevronRight } from 'lucide-react';
import { ClientType } from '../types';

interface WhoWeServeSectionProps {
  onSelectClientType: (type: ClientType) => void;
}

export const WhoWeServeSection: React.FC<WhoWeServeSectionProps> = ({ onSelectClientType }) => {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const getIcon = (id: string) => {
    switch (id) {
      case 'offices':
        return <Building2 className="w-12 h-12 text-[#008a3e]" />;
      case 'commercial':
        return <Building className="w-12 h-12 text-[#008a3e]" />;
      case 'residential':
        return <Home className="w-12 h-12 text-[#008a3e]" />;
      case 'retail':
        return <Store className="w-12 h-12 text-[#008a3e]" />;
      case 'institutional':
        return <Landmark className="w-12 h-12 text-[#008a3e]" />;
      default:
        return <PlusCircle className="w-12 h-12 text-[#008a3e]" />;
    }
  };

  return (
    <section
      id="who-we-serve"
      className="py-20 md:py-24 px-6 md:px-16 bg-white border-t border-[#eff6eb]"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#171d17] mb-4 tracking-tight">
            Who We Serve
          </h2>
          <p className="text-base md:text-lg text-[#3e4a3e]">
            We provide tailored facilities management solutions for a variety of premium spaces.
          </p>
        </div>

        {/* 6 Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {WHO_WE_SERVE.map((item) => {
            const isSelected = selectedItem === item.id;
            return (
              <div
                key={item.id}
                id={`serve-card-${item.id}`}
                onClick={() => {
                  setSelectedItem(isSelected ? null : item.id);
                  onSelectClientType(item);
                }}
                className={`p-8 rounded-2xl flex flex-col items-center text-center transition-all duration-300 border cursor-pointer group ${
                  isSelected
                    ? 'bg-[#eff6eb] border-[#008a3e] shadow-[0_8px_24px_rgba(0,138,62,0.12)] scale-[1.02]'
                    : 'bg-[#eff6eb] hover:bg-[#eff6eb]/80 border-[#e4eae0] hover:border-[#bdcabb] hover:shadow-md'
                }`}
              >
                <div className="mb-4 transform group-hover:scale-110 transition-transform duration-200">
                  {getIcon(item.id)}
                </div>
                <span className="font-semibold text-base md:text-lg text-[#333333] group-hover:text-[#008a3e] transition-colors">
                  {item.name}
                </span>
                <span className="mt-2 text-xs font-medium text-[#008a3e] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  <span>Explore Scope</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            );
          })}
        </div>

        {/* Dynamic Details Expansion if an item is active */}
        {selectedItem && (
          <div className="mt-8 max-w-4xl mx-auto bg-[#eff6eb] p-6 rounded-2xl border border-[#008a3e]/30 shadow-xs animate-in fade-in duration-300">
            {(() => {
              const active = WHO_WE_SERVE.find((c) => c.id === selectedItem);
              if (!active) return null;
              return (
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-lg text-[#171d17] flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#008a3e]" />
                      Custom Protocol for {active.name}
                    </h4>
                    <p className="text-sm text-[#3e4a3e] mt-1">{active.description}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {active.typicalServices.map((srv, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 bg-white px-3 py-1 rounded-full text-xs font-medium text-[#006b2e] border border-[#bdcabb]/40"
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#4ade80]" />
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </section>
  );
};
