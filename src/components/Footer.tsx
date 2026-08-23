import React from 'react';
import { Leaf, Instagram, ArrowUp } from 'lucide-react';

interface FooterProps {
  onQuickNav?: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onQuickNav }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="main-footer" className="w-full bg-[#2c322b] text-white">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-4">
            <div className="text-2xl font-bold text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[#008a3e] flex items-center justify-center text-white">
                <Leaf className="w-5 h-5 fill-white" />
              </span>
              <span>Total FMC</span>
            </div>
            <p className="text-sm text-[#bdcabb] leading-relaxed">
              Cleaner Spaces. Healthier Workplaces.
            </p>
            <p className="text-xs text-[#bdcabb]/80 mt-2">
              Delivering high-touch commercial hygiene and sustainable facilities excellence across premier enterprise properties.
            </p>
          </div>

          {/* Column 2: Core Links */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-xs font-bold text-[#6dfe9c] uppercase tracking-wider mb-2">Navigation</h4>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNav('home');
              }}
              className="text-sm text-[#6dfe9c] font-semibold hover:underline cursor-pointer transition-colors"
            >
              Home
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                handleNav('services');
              }}
              className="text-sm text-[#bdcabb] hover:text-white hover:underline cursor-pointer transition-colors"
            >
              Services
            </a>
            <a
              href="#who-we-serve"
              onClick={(e) => {
                e.preventDefault();
                handleNav('who-we-serve');
              }}
              className="text-sm text-[#bdcabb] hover:text-white hover:underline cursor-pointer transition-colors"
            >
              About &amp; Sectors
            </a>
            <a
              href="#why-us"
              onClick={(e) => {
                e.preventDefault();
                handleNav('why-us');
              }}
              className="text-sm text-[#bdcabb] hover:text-white hover:underline cursor-pointer transition-colors"
            >
              Why Us
            </a>
            <a
              href="#process"
              onClick={(e) => {
                e.preventDefault();
                handleNav('process');
              }}
              className="text-sm text-[#bdcabb] hover:text-white hover:underline cursor-pointer transition-colors"
            >
              Our Process
            </a>
          </div>

          {/* Column 3: Facility Solutions */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-xs font-bold text-white/90 uppercase tracking-wider mb-2">Capabilities</h4>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                handleNav('services');
              }}
              className="text-sm text-[#bdcabb] hover:text-white hover:underline cursor-pointer transition-colors"
            >
              Janitorial Management
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                handleNav('services');
              }}
              className="text-sm text-[#bdcabb] hover:text-white hover:underline cursor-pointer transition-colors"
            >
              Floor &amp; Deep Maintenance
            </a>
            <a
              href="#who-we-serve"
              onClick={(e) => {
                e.preventDefault();
                handleNav('who-we-serve');
              }}
              className="text-sm text-[#bdcabb] hover:text-white hover:underline cursor-pointer transition-colors"
            >
              Commercial Landscaping
            </a>
            <a
              href="#why-us"
              onClick={(e) => {
                e.preventDefault();
                handleNav('why-us');
              }}
              className="text-sm text-[#bdcabb] hover:text-white hover:underline cursor-pointer transition-colors"
            >
              Hygiene &amp; Energy Audit
            </a>
          </div>

          {/* Column 4: Contact & Social */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-white/90 uppercase tracking-wider mb-1">Connect</h4>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('contact');
              }}
              className="text-sm text-[#bdcabb] hover:text-white hover:underline cursor-pointer transition-colors"
            >
              Contact Support &amp; SLA
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#bdcabb] hover:text-white hover:underline cursor-pointer transition-colors inline-flex items-center gap-2 mt-1"
            >
              <Instagram className="w-4 h-4 text-[#6dfe9c]" />
              <span>Instagram</span>
            </a>

            {/* Scroll to Top Button */}
            <button
              onClick={scrollToTop}
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#6dfe9c] bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-lg transition-all w-fit cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-[#bdcabb]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#bdcabb] gap-4">
          <p>© 2024 Total FMC Facility Services. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-white cursor-pointer transition-colors">Safety Standards</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
