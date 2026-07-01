import React from 'react';
import { Landmark, Facebook, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer id="main-footer" className="bg-forest-dark text-white pt-16 pb-8 border-t border-gold/20 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gold" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Brand & Desc */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gold/15 text-gold">
                <Landmark className="w-6 h-6" />
              </div>
              <div>
                <span className="font-heading text-xl font-bold tracking-tight block">
                  Real Ranch
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold block -mt-1">
                  Properties
                </span>
              </div>
            </div>
            
            <p className="text-xs text-white/70 font-light leading-relaxed">
              We are Nairobi’s premier boutique real estate consultancy. Delivering fully verified, clean-title land plots, ready residential spaces, and strategic wealth-growing options since 2018.
            </p>

            <div className="flex gap-3 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-all cursor-pointer"
                aria-label="Follow Real Ranch Properties on Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation links */}
          <div className="space-y-4">
            <h4 className="font-heading text-sm font-bold text-gold uppercase tracking-wider">Quick Links</h4>
            <nav className="flex flex-col gap-2.5">
              {[
                { label: "Home", href: "#home" },
                { label: "About Us", href: "#about" },
                { label: "Our Listings", href: "#properties" },
                { label: "Why Partners Trust Us", href: "#why-choose-us" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact Consultant", href: "#contact" }
              ].map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-xs text-white/70 hover:text-gold transition-colors flex items-center gap-1.5 font-light"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-gold/60" />
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 3: Popular locations tags */}
          <div className="space-y-4">
            <h4 className="font-heading text-sm font-bold text-gold uppercase tracking-wider">Prime Locations</h4>
            <div className="flex flex-wrap gap-2 pt-1">
              {["Ruiru Kamakis", "Kilimani, Nairobi", "Westlands", "Mombasa Road", "Syokimau", "Nanyuki, Laikipia", "Kajiado Outskirts", "Eastern Bypass"].map((tag, idx) => (
                <span 
                  key={idx} 
                  className="bg-white/5 border border-white/10 hover:border-gold/30 hover:text-gold text-[10px] uppercase font-semibold tracking-wider px-3 py-1.5 rounded-lg text-white/80 transition-all cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Col 4: Reach Out details */}
          <div className="space-y-4">
            <h4 className="font-heading text-sm font-bold text-gold uppercase tracking-wider">Reach Out</h4>
            <div className="space-y-3.5 text-xs text-white/70 font-light">
              <div className="flex gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex gap-2.5">
                <Phone className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <span className="font-mono">{COMPANY_INFO.phone}</span>
              </div>
              <div className="flex gap-2.5">
                <Mail className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <span className="font-mono">{COMPANY_INFO.email}</span>
              </div>
            </div>
          </div>

        </div>

        <hr className="border-white/10 my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50 font-light text-center">
          <p>&copy; {currentYear} Real Ranch Properties Ltd. All Rights Reserved.</p>
          <p className="flex items-center gap-2">
            <span>Verified Title Deed Guarantee</span>
            <span>&bull;</span>
            <span>Regulated Real Estate Agency in Kenya</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
