import React, { useState } from 'react';
import { Search, MapPin, Building, Coins, ArrowRight, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data';
import { motion } from 'motion/react';

interface HeroProps {
  onSearch: (filters: { location: string; type: string; maxPrice: number }) => void;
}

export default function Hero({ onSearch }: HeroProps) {
  const [location, setLocation] = useState('');
  const [type, setType] = useState('all');
  const [budget, setBudget] = useState('all');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let maxPrice = Infinity;
    if (budget !== 'all') {
      maxPrice = parseInt(budget);
    }

    onSearch({
      location,
      type,
      maxPrice
    });

    // Smooth scroll to properties section
    const propSection = document.getElementById('properties');
    if (propSection) {
      const offset = 80;
      const elementPosition = propSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const handleScrollToProperties = () => {
    const propSection = document.getElementById('properties');
    if (propSection) {
      const offset = 80;
      const elementPosition = propSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-24 pb-16 flex items-center justify-center bg-forest-dark overflow-hidden"
    >
      {/* Decorative luxury abstract background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-forest-light/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#C9A84C_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs uppercase tracking-[0.2em] font-semibold"
            >
              <span className="flex h-2 w-2 rounded-full bg-gold animate-pulse"></span>
              Verified Kenyan Properties
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
            >
              Find Your Perfect <br />
              <span className="text-gold italic">Property</span> in Kenya
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-cream-dark/80 text-base sm:text-lg max-w-xl font-light leading-relaxed"
            >
              {COMPANY_INFO.subtext} Let us guide you to premium ready-title plots, magnificent metropolitan homes, and strategic investment land.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                id="hero-browse-cta"
                onClick={handleScrollToProperties}
                className="bg-gold hover:bg-gold-dark text-forest-dark font-bold text-sm uppercase tracking-wider px-6 py-3.5 rounded-lg shadow-xl hover:shadow-gold/20 flex items-center gap-2 transition-all group"
              >
                Browse Properties
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                id="hero-talk-cta"
                href="https://wa.me/254727136839"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 border border-white/20 hover:border-gold hover:bg-white/10 text-white font-bold text-sm uppercase tracking-wider px-6 py-3.5 rounded-lg flex items-center gap-2 transition-all"
              >
                <MessageSquare className="w-4 h-4 text-gold" />
                Talk to an Agent
              </a>
            </motion.div>

            {/* Interactive Search Box */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 w-full max-w-2xl"
            >
              <form 
                onSubmit={handleSearchSubmit}
                className="bg-white p-3 rounded-xl sm:rounded-2xl shadow-2xl text-gray-800 grid grid-cols-1 sm:grid-cols-3 gap-3 border border-gold/10"
              >
                {/* Location Select */}
                <div className="relative">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1 px-1">Location</label>
                  <div className="flex items-center bg-gray-50 rounded-lg px-3 py-2">
                    <MapPin className="w-4 h-4 text-gold shrink-0 mr-2" />
                    <input 
                      type="text"
                      placeholder="e.g. Ruiru, Kilimani..."
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="bg-transparent text-sm font-medium w-full focus:outline-none placeholder:text-gray-400 text-gray-800"
                    />
                  </div>
                </div>

                {/* Property Type Select */}
                <div className="relative">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1 px-1">Type</label>
                  <div className="flex items-center bg-gray-50 rounded-lg px-3 py-2">
                    <Building className="w-4 h-4 text-gold shrink-0 mr-2" />
                    <select 
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="bg-transparent text-sm font-medium w-full focus:outline-none text-gray-800 cursor-pointer"
                    >
                      <option value="all">Any Type</option>
                      <option value="plot">Plots / Land</option>
                      <option value="apartment">Apartments</option>
                      <option value="commercial">Commercial</option>
                      <option value="land">Agricultural Land</option>
                    </select>
                  </div>
                </div>

                {/* Budget Select */}
                <div className="relative">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1 px-1">Max Budget</label>
                  <div className="flex items-center bg-gray-50 rounded-lg px-3 py-2">
                    <Coins className="w-4 h-4 text-gold shrink-0 mr-2" />
                    <select 
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="bg-transparent text-sm font-medium w-full focus:outline-none text-gray-800 cursor-pointer"
                    >
                      <option value="all">No Limit</option>
                      <option value="1500000">KES 1.5M</option>
                      <option value="3000000">KES 3.0M</option>
                      <option value="5000000">KES 5.0M</option>
                      <option value="15000000">KES 15.0M</option>
                      <option value="30000000">KES 30.0M</option>
                    </select>
                  </div>
                </div>

                {/* Search Button (Takes full width on mobile, spans search grid) */}
                <div className="sm:col-span-3 pt-1">
                  <button
                    type="submit"
                    className="w-full bg-forest hover:bg-forest-light text-white font-bold text-xs uppercase tracking-widest py-3 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md hover:shadow-xl"
                  >
                    <Search className="w-4 h-4" />
                    Find Properties Now
                  </button>
                </div>
              </form>
            </motion.div>
          </div>

          {/* Hero Right Visual Column - Replaced with an elegant Trust & Stats Board */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-[420px] rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-6 sm:p-8 shadow-2xl space-y-6 text-white"
            >
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest font-bold text-gold/80 block">Value Guarantee</span>
                <h3 className="font-heading text-2xl font-bold tracking-tight text-white">Secure Transactions</h3>
                <p className="text-sm text-cream-dark/70 font-light leading-relaxed">
                  We specialize in vetted properties across Kenya. Every single listing in our catalog is guaranteed for ownership safety and hassle-free transfers.
                </p>
              </div>

              <div className="h-[1px] bg-white/10" />

              {/* Verified Trust Pillars */}
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-gold/10 border border-gold/30 text-gold shrink-0">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">100% Verified Titles</h4>
                    <p className="text-xs text-cream-dark/60 font-light">All registry records are fully search-checked prior to inclusion.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-gold/10 border border-gold/30 text-gold shrink-0">
                    <Coins className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">No Hidden Agency Fees</h4>
                    <p className="text-xs text-cream-dark/60 font-light">Transparent pricing structures directly from trusted owners.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-gold/10 border border-gold/30 text-gold shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Premium Strategic Areas</h4>
                    <p className="text-xs text-cream-dark/60 font-light">Positioned near key development highways and commuter routes.</p>
                  </div>
                </div>
              </div>

              <div className="h-[1px] bg-white/10" />

              {/* Statistics Row */}
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="block text-2xl font-extrabold text-gold font-heading">100%</span>
                  <span className="text-[10px] uppercase tracking-wider text-cream-dark/50 font-medium">Registry Clear</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="block text-2xl font-extrabold text-gold font-heading">Zero</span>
                  <span className="text-[10px] uppercase tracking-wider text-cream-dark/50 font-medium">Legal Disputes</span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
