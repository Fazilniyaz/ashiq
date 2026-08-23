import React, { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { ConsultationFormState } from '../types';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ConsultationFormState>({
    name: '',
    email: '',
    service: 'Housekeeping Services',
    message: '',
    phone: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMessage('Please enter a valid work email address.');
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      service: 'Housekeeping Services',
      message: '',
      phone: '',
    });
  };

  return (
    <section id="contact" className="py-20 md:py-28 px-6 md:px-16 bg-[#e9f0e6] relative">
      <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Left Column: Contact Info */}
        <div className="flex flex-col gap-6">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#171d17] leading-tight tracking-tight">
            Get in Touch for a <br />
            <span className="text-[#008a3e]">Free Consultation</span>
          </h2>

          <p className="text-lg text-[#3e4a3e] max-w-lg leading-relaxed font-normal">
            Ready to elevate the hygiene and maintenance of your space? Contact us today to discuss your facility management needs and get a customized quote.
          </p>

          <div className="space-y-6 pt-2">
            {/* Office Address */}
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#008a3e] shrink-0 shadow-xs border border-[#dee4da]">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-[#333333]">Our Office</h4>
                <p className="text-base text-[#3e4a3e] mt-0.5">
                  123 Corporate Park, Business District, City 10001
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#008a3e] shrink-0 shadow-xs border border-[#dee4da]">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-[#333333]">Phone</h4>
                <a
                  href="tel:+917871211642"
                  className="text-base text-[#3e4a3e] hover:text-[#008a3e] font-medium transition-colors mt-0.5 inline-block"
                >
                  +91 78712 11642
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#008a3e] shrink-0 shadow-xs border border-[#dee4da]">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-[#333333]">Email</h4>
                <a
                  href="mailto:info@totalfmc.com"
                  className="text-base text-[#3e4a3e] hover:text-[#008a3e] font-medium transition-colors mt-0.5 inline-block"
                >
                  info@totalfmc.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form Card */}
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-[#eff6eb]">
          {submitted ? (
            <div className="text-center py-8 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#eff6eb] text-[#008a3e] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10 text-[#008a3e]" />
              </div>
              <h3 className="text-2xl font-bold text-[#171d17] mb-2">Thank You, {formData.name}!</h3>
              <p className="text-base text-[#3e4a3e] max-w-sm mb-6">
                Your consultation request for <strong className="text-[#006b2e]">{formData.service}</strong> has been received. Our facility specialist will contact you at <strong>{formData.email}</strong> within 2 business hours.
              </p>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#008a3e] hover:text-[#006b2e] bg-[#eff6eb] px-5 py-2.5 rounded-full cursor-pointer hover:bg-[#dee4da] transition-colors"
              >
                <span>Submit Another Request</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {errorMessage && (
                <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
                  {errorMessage}
                </div>
              )}

              {/* Full Name */}
              <div>
                <label className="block text-sm font-bold text-[#333333] mb-2" htmlFor="contact-name">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full bg-[#eff6eb] border border-[#dee4da] rounded-lg px-4 py-3 text-base text-[#171d17] placeholder:text-[#6e7a6d] focus:outline-none focus:ring-2 focus:ring-[#008a3e] focus:bg-white transition-all"
                />
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-sm font-bold text-[#333333] mb-2" htmlFor="contact-email">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full bg-[#eff6eb] border border-[#dee4da] rounded-lg px-4 py-3 text-base text-[#171d17] placeholder:text-[#6e7a6d] focus:outline-none focus:ring-2 focus:ring-[#008a3e] focus:bg-white transition-all"
                />
              </div>

              {/* Service Needed */}
              <div>
                <label className="block text-sm font-bold text-[#333333] mb-2" htmlFor="contact-service">
                  Service Needed
                </label>
                <select
                  id="contact-service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full bg-[#eff6eb] border border-[#dee4da] rounded-lg px-4 py-3 text-base text-[#171d17] focus:outline-none focus:ring-2 focus:ring-[#008a3e] focus:bg-white transition-all cursor-pointer"
                >
                  <option value="Housekeeping Services">Housekeeping Services</option>
                  <option value="Cleaning Services (Deep Clean)">Cleaning Services (Deep Clean)</option>
                  <option value="Facility Maintenance & Janitorial">Facility Maintenance & Janitorial</option>
                  <option value="Commercial Floor Care & Polishing">Commercial Floor Care & Polishing</option>
                  <option value="Other Custom Facility Services">Other Custom Facility Services</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-bold text-[#333333] mb-2" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  placeholder="Tell us about your requirements, facility type, or square footage..."
                  className="w-full bg-[#eff6eb] border border-[#dee4da] rounded-lg px-4 py-3 text-base text-[#171d17] placeholder:text-[#6e7a6d] focus:outline-none focus:ring-2 focus:ring-[#008a3e] focus:bg-white transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                id="contact-submit-btn"
                type="submit"
                disabled={isSubmitting}
                className="bg-[#008a3e] hover:bg-[#006b2e] active:scale-98 text-white px-8 py-4 rounded-lg font-semibold text-base transition-all duration-200 shadow-[0_8px_16px_rgba(0,138,62,0.2)] w-full mt-2 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <span>Send Message</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
