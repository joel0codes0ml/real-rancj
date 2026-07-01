import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, Landmark } from 'lucide-react';
import { COMPANY_INFO } from '../data';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Properties", href: "#properties" },
    { label: "Why Choose Us", href: "#why-choose-us" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of sticky header
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-forest text-white shadow-xl py-3 border-b border-gold/20' 
          : 'bg-transparent text-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            id="header-logo"
            href="#home" 
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center gap-2 group focus:outline-none"
          >
            <div className={`p-2 rounded-lg transition-colors ${isScrolled ? 'bg-gold/15 text-gold' : 'bg-white/10 text-gold'}`}>
              <Landmark className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <span className="font-heading text-lg md:text-xl font-bold tracking-tight block">
                Real Ranch
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold block -mt-1">
                Properties
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-sm font-medium tracking-wide transition-all duration-200 hover:text-gold relative py-1 group`}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Call to Action Buttons */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              id="header-phone-cta"
              href={`tel:${COMPANY_INFO.phone}`}
              className="flex items-center gap-2 text-sm font-medium hover:text-gold transition-colors"
            >
              <Phone className="w-4 h-4 text-gold" />
              <span className="font-mono">{COMPANY_INFO.phone}</span>
            </a>
            <a
              id="header-whatsapp-cta"
              href={`https://wa.me/254727136839`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold hover:bg-gold-dark text-forest-dark font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Talk to Agent
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-white/10 text-white focus:outline-none"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6 text-gold" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div 
          id="mobile-nav-drawer"
          className="lg:hidden absolute top-full left-0 right-0 bg-forest-dark text-white border-t border-white/10 shadow-2xl py-6 px-4 animate-fadeIn"
        >
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-base font-medium py-2 px-3 rounded-lg hover:bg-white/5 hover:text-gold transition-all"
              >
                {link.label}
              </a>
            ))}
            <div className="h-[1px] bg-white/10 my-2" />
            <div className="flex flex-col sm:flex-row gap-4 items-stretch px-3">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center justify-center gap-2 py-2.5 text-sm font-medium border border-white/20 rounded-lg hover:border-gold hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span className="font-mono">{COMPANY_INFO.phone}</span>
              </a>
              <a
                href="https://wa.me/254727136839"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold hover:bg-gold-dark text-forest-dark text-center font-bold text-sm uppercase tracking-wider py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Agent
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
