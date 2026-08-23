import React from 'react';
import { X, CheckCircle2, ShieldCheck, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectQuote: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onSelectQuote,
}) => {
  if (!service) return null;

  return (
    <div
      id="service-detail-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="service-detail-modal-content"
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#dee4da] relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image Cover */}
        <div className="h-52 relative overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <span className="inline-flex items-center gap-1 bg-[#008a3e] px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3" />
              Official Service Specification
            </span>
            <h3 className="text-2xl font-bold">{service.title}</h3>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Detailed Description */}
          <div>
            <h4 className="text-sm font-bold text-[#333333] uppercase tracking-wider mb-2">
              Operational Scope
            </h4>
            <p className="text-base text-[#3e4a3e] leading-relaxed">
              {service.detailedDescription || service.description}
            </p>
          </div>

          {/* Core Checklists */}
          <div>
            <h4 className="text-sm font-bold text-[#333333] uppercase tracking-wider mb-3">
              Included Standard Tasks
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#eff6eb] border border-[#dee4da]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#4ade80] shrink-0" />
                  <span className="text-sm text-[#171d17] font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quality Standards & Protocols */}
          {service.standards && (
            <div>
              <h4 className="text-sm font-bold text-[#333333] uppercase tracking-wider mb-3">
                Quality &amp; Safety Protocols
              </h4>
              <div className="space-y-2">
                {service.standards.map((std, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-[#3e4a3e]">
                    <ShieldCheck className="w-4 h-4 text-[#008a3e] shrink-0 mt-0.5" />
                    <span>{std}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Frequency Options */}
          {service.frequencies && (
            <div>
              <h4 className="text-sm font-bold text-[#333333] uppercase tracking-wider mb-2">
                Available Frequency Models
              </h4>
              <div className="flex flex-wrap gap-2">
                {service.frequencies.map((freq, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#e9f0e6] text-[#006b2e] border border-[#bdcabb]/60"
                  >
                    <Clock className="w-3.5 h-3.5 text-[#008a3e]" />
                    {freq}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 border-t border-[#eff6eb] flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={onClose}
              className="text-sm font-semibold text-[#6e7a6d] hover:text-[#171d17] cursor-pointer"
            >
              Back to Overview
            </button>
            <button
              onClick={() => {
                onClose();
                onSelectQuote(service.title);
              }}
              className="w-full sm:w-auto bg-[#008a3e] hover:bg-[#006b2e] text-white px-6 py-3 rounded-full font-bold text-sm transition-all shadow-[0_4px_12px_rgba(0,138,62,0.25)] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Request Quote for this Service</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
