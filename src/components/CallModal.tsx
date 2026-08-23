import React, { useState } from 'react';
import { X, Phone, Copy, Check, Clock, ShieldAlert } from 'lucide-react';

interface CallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CallModal: React.FC<CallModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const phoneNumber = '+91 78712 11642';

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(phoneNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="call-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="call-modal-content"
        className="bg-white rounded-3xl max-w-md w-full p-6 md:p-8 shadow-2xl border border-[#dee4da] relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#6e7a6d] hover:text-[#171d17] hover:bg-[#eff6eb] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[#eff6eb] text-[#008a3e] flex items-center justify-center mb-4 ring-8 ring-[#eff6eb]/50">
            <Phone className="w-8 h-8 fill-[#008a3e]" />
          </div>

          <h3 className="text-2xl font-bold text-[#171d17] mb-1">Direct Facility Hotline</h3>
          <p className="text-sm text-[#3e4a3e] mb-6">
            Connect directly with our senior operations team for instant inquiries or on-site inspections.
          </p>

          {/* Large Phone Banner */}
          <div className="w-full bg-[#eff6eb] p-4 rounded-2xl border border-[#008a3e]/30 flex items-center justify-between gap-3 mb-5">
            <span className="text-xl font-extrabold text-[#006b2e] tracking-tight">
              {phoneNumber}
            </span>
            <button
              onClick={handleCopy}
              className="p-2 rounded-xl bg-white hover:bg-[#dee4da] text-[#008a3e] shadow-xs transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
              title="Copy Phone Number"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Call Button */}
          <a
            href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
            className="w-full bg-[#008a3e] hover:bg-[#006b2e] text-white py-3.5 rounded-xl font-bold text-base transition-all shadow-[0_8px_16px_rgba(0,138,62,0.25)] flex items-center justify-center gap-2 mb-4"
          >
            <Phone className="w-5 h-5 fill-white" />
            <span>Dial Now</span>
          </a>

          {/* Operating Hours Info */}
          <div className="w-full space-y-2 text-left text-xs text-[#3e4a3e] bg-[#f5fbf1] p-3.5 rounded-xl border border-[#dee4da]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#008a3e] shrink-0" />
              <span><strong>Standard Inquiries:</strong> Monday – Saturday (8:00 AM – 8:00 PM)</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#008a3e] shrink-0" />
              <span><strong>Contracted Clients:</strong> 24/7 Emergency Dispatch Priority</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
