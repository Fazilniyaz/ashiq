import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Leaf } from 'lucide-react';

interface NavbarProps {
  onCallClick: () => void;
  onQuoteClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCallClick, onQuoteClick }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'services', 'who-we-serve', 'why-us', 'process', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId === 'who-we-serve' ? 'services' : sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'About', href: '#who-we-serve', id: 'who-we-serve' },
    { name: 'Why Us', href: '#why-us', id: 'why-us' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 w-full transition-all duration-300 z-50 ${
        scrolled
          ? 'bg-[#f5fbf1]/95 backdrop-blur-md shadow-sm border-b border-[#bdcabb]/30'
          : 'bg-[#f5fbf1]/90 backdrop-blur-md'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          id="nav-brand-logo"
          className="flex items-center gap-2 text-[#008a3e] font-bold text-2xl tracking-tight select-none cursor-pointer group"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
        >
          <span className="w-8 h-8 rounded-lg bg-[#008a3e]/10 flex items-center justify-center text-[#008a3e] group-hover:scale-105 transition-transform">
            <Leaf className="w-5 h-5 fill-[#008a3e]" />
          </span>
          <span className="text-[#171d17] font-semibold text-xl md:text-2xl flex items-center gap-1.5">
            Total <span className="text-[#008a3e] font-bold">FMC</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                id={`nav-link-${link.id}`}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`text-sm font-semibold transition-all duration-200 py-1 relative ${
                  isActive
                    ? 'text-[#006b2e] border-b-2 border-[#006b2e]'
                    : 'text-[#3e4a3e] hover:text-[#008a3e]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            id="nav-call-btn"
            onClick={onCallClick}
            className="bg-[#008a3e] hover:bg-[#006b2e] active:scale-95 text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 flex items-center gap-2 shadow-[0_4px_12px_rgba(0,107,46,0.18)] cursor-pointer"
          >
            <Phone className="w-4 h-4 fill-white" />
            <span>Call Now</span>
          </button>

          {/* Mobile menu toggle button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#171d17] hover:bg-[#eff6eb] transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="md:hidden bg-[#f5fbf1] border-b border-[#bdcabb]/40 px-6 py-5 shadow-lg animate-in slide-in-from-top duration-200"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`text-base font-semibold py-2 px-3 rounded-lg transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#eff6eb] text-[#006b2e] font-bold'
                    : 'text-[#3e4a3e] hover:bg-[#eff6eb]'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 border-t border-[#dee4da] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onQuoteClick();
                }}
                className="w-full bg-[#eff6eb] border border-[#008a3e] text-[#008a3e] font-semibold py-3 rounded-xl hover:bg-[#008a3e] hover:text-white transition-colors"
              >
                Get a Free Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
