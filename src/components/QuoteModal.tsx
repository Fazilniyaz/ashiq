import React, { useState } from 'react';
import { X, Calculator, CheckCircle2, ArrowRight, Building2, Sparkles, Send } from 'lucide-react';
import { QuoteCalculationState } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  initialService,
}) => {
  const [formData, setFormData] = useState<QuoteCalculationState>({
    facilityType: 'Offices',
    sqFt: 5000,
    frequency: 'daily',
    services: initialService ? [initialService] : ['Daily Housekeeping', 'Washroom Sanitization'],
    name: '',
    email: '',
    phone: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const facilityOptions = [
    'Offices',
    'Commercial Buildings',
    'Residential Communities',
    'Retail Spaces',
    'Institutional Facilities',
    'Other Custom Facilities',
  ];

  const availableServices = [
    'Daily Housekeeping',
    'Washroom Sanitization',
    'Deep Cleaning & Sanitization',
    'Industrial Floor Buffing & Polishing',
    'Exterior & High-Rise Glass Cleaning',
    'Waste Management & Recycling',
  ];

  const toggleService = (srv: string) => {
    setFormData((prev) => {
      const exists = prev.services.includes(srv);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== srv)
          : [...prev.services, srv],
      };
    });
  };

  // Estimate staffing recommendation based on sq ft & frequency
  const estimatedStaff = Math.max(1, Math.round(formData.sqFt / 2500));
  const estimatedHours = formData.frequency === 'daily' ? '8 hrs / day' : 'Scheduled rotations';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      id="quote-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="quote-modal-content"
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#dee4da] relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 md:px-8 py-5 border-b border-[#eff6eb] flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#eff6eb] flex items-center justify-center text-[#008a3e]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-xl text-[#171d17]">Facility Quote Estimator</h3>
              <p className="text-xs text-[#3e4a3e]">Get an instant estimate customized for your facility</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#6e7a6d] hover:text-[#171d17] hover:bg-[#eff6eb] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8">
          {submitted ? (
            <div className="py-10 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#eff6eb] text-[#008a3e] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10 text-[#008a3e]" />
              </div>
              <h4 className="text-2xl font-bold text-[#171d17] mb-2">Quote Request Prepared!</h4>
              <p className="text-sm text-[#3e4a3e] max-w-md mb-6">
                Thank you, <strong>{formData.name || 'valued customer'}</strong>. Our facility director is reviewing your specifications for <strong>{formData.facilityType}</strong> ({formData.sqFt.toLocaleString()} sq. ft.) and will dispatch a formal SLA quote to <strong>{formData.email}</strong>.
              </p>
              <button
                onClick={onClose}
                className="bg-[#008a3e] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#006b2e] transition-colors"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Facility Type Selector */}
              <div>
                <label className="block text-sm font-bold text-[#333333] mb-2">
                  1. Select Facility Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {facilityOptions.map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setFormData({ ...formData, facilityType: type })}
                      className={`p-3 rounded-xl text-xs font-semibold text-left transition-all border cursor-pointer ${
                        formData.facilityType === type
                          ? 'bg-[#eff6eb] border-[#008a3e] text-[#006b2e] shadow-xs'
                          : 'bg-white border-[#dee4da] text-[#3e4a3e] hover:bg-[#eff6eb]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Square Footage Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold text-[#333333]">
                    2. Approximate Area Size
                  </label>
                  <span className="text-sm font-bold text-[#008a3e] bg-[#eff6eb] px-3 py-1 rounded-full">
                    {formData.sqFt.toLocaleString()} sq. ft.
                  </span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="50000"
                  step="500"
                  value={formData.sqFt}
                  onChange={(e) => setFormData({ ...formData, sqFt: Number(e.target.value) })}
                  className="w-full h-2 bg-[#dee4da] rounded-lg appearance-none cursor-pointer accent-[#008a3e]"
                />
                <div className="flex justify-between text-[11px] text-[#6e7a6d] mt-1">
                  <span>500 sq. ft.</span>
                  <span>10,000 sq. ft.</span>
                  <span>25,000 sq. ft.</span>
                  <span>50,000+ sq. ft.</span>
                </div>
              </div>

              {/* Service Frequency */}
              <div>
                <label className="block text-sm font-bold text-[#333333] mb-2">
                  3. Service Frequency
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {[
                    { id: 'daily', label: 'Daily (7 days)' },
                    { id: 'weekly', label: 'Weekly' },
                    { id: 'biweekly', label: 'Bi-Weekly' },
                    { id: 'monthly', label: 'Monthly' },
                    { id: 'one-time', label: 'One-Time Deep' },
                  ].map((freq) => (
                    <button
                      type="button"
                      key={freq.id}
                      onClick={() =>
                        setFormData({
                          ...formData,
                          frequency: freq.id as QuoteCalculationState['frequency'],
                        })
                      }
                      className={`p-2.5 rounded-xl text-xs font-semibold text-center transition-all border cursor-pointer ${
                        formData.frequency === freq.id
                          ? 'bg-[#008a3e] text-white border-[#008a3e]'
                          : 'bg-white border-[#dee4da] text-[#3e4a3e] hover:bg-[#eff6eb]'
                      }`}
                    >
                      {freq.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Required Scopes */}
              <div>
                <label className="block text-sm font-bold text-[#333333] mb-2">
                  4. Required Service Modules
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {availableServices.map((srv) => {
                    const active = formData.services.includes(srv);
                    return (
                      <button
                        type="button"
                        key={srv}
                        onClick={() => toggleService(srv)}
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl text-xs text-left border cursor-pointer transition-all ${
                          active
                            ? 'bg-[#eff6eb] border-[#008a3e] text-[#006b2e] font-semibold'
                            : 'bg-white border-[#dee4da] text-[#3e4a3e] hover:bg-[#eff6eb]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[#008a3e]' : 'text-[#bdcabb]'
                          }`}
                        />
                        <span>{srv}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Instant SLA Estimate Summary Banner */}
              <div className="bg-[#eff6eb] p-4 rounded-2xl border border-[#008a3e]/30 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#006b2e] uppercase tracking-wider">
                    Recommended Resource Allocation
                  </p>
                  <p className="text-base font-bold text-[#171d17] mt-0.5">
                    {estimatedStaff} Certified Personnel ({estimatedHours})
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#008a3e] bg-white px-3 py-1 rounded-full shadow-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    Custom SLA
                  </span>
                </div>
              </div>

              {/* Contact Credentials to receive quote */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-bold text-[#333333] mb-1">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Smith"
                    className="w-full bg-[#eff6eb] border border-[#dee4da] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#008a3e]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#333333] mb-1">
                    Work Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@company.com"
                    className="w-full bg-[#eff6eb] border border-[#dee4da] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#008a3e]"
                  />
                </div>
              </div>

              {/* Submit Quote */}
              <button
                type="submit"
                className="w-full bg-[#008a3e] hover:bg-[#006b2e] active:scale-98 text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-[0_4px_16px_rgba(0,138,62,0.25)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Request Custom Quote &amp; Site Walk-Through</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
