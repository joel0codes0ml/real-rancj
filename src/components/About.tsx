import React from 'react';
import { ShieldCheck, MapPin, Clock, PhoneCall, Award, Users, CheckCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section 
      id="about" 
      className="py-20 bg-cream relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Corporate Profile Panel with zero photographic assets */}
          <div className="lg:col-span-5 relative order-last lg:order-first flex justify-center">
            <div className="w-full max-w-[420px] rounded-2xl bg-forest-dark border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-xl pointer-events-none" />
              
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-[10px] uppercase tracking-wider font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  Established Integrity
                </div>
                <h3 className="font-heading text-2xl font-bold text-white">Trust, Verified.</h3>
                <p className="text-xs text-cream-dark/70 font-light leading-relaxed">
                  Real Ranch Properties was founded to solve a major issue in Kenyan real estate: land and property fraud. We operate on a strict verification-first mandate.
                </p>
              </div>

              <div className="h-[1px] bg-white/10" />

              <div className="space-y-4 text-xs">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gold/10 border border-gold/20 text-gold shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Due Diligence First</h4>
                    <p className="text-cream-dark/60 font-light">Every listing undergoes comprehensive registry search checks.</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gold/10 border border-gold/20 text-gold shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Direct-to-Owner Pipeline</h4>
                    <p className="text-cream-dark/60 font-light">We deal strictly with legitimate owners and authorized direct links.</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gold/10 border border-gold/20 text-gold shrink-0">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Personal Liaison Support</h4>
                    <p className="text-cream-dark/60 font-light">Dedicated consultants guide you through title transfers and legal signings.</p>
                  </div>
                </div>
              </div>

              <div className="h-[1px] bg-white/10" />

              <div className="bg-white/[0.03] border border-white/5 p-4 rounded-xl text-center">
                <p className="text-[11px] text-cream-dark/60 italic font-light">
                  "Protecting your real estate investment from start to title deed transfer."
                </p>
              </div>
            </div>
          </div>

          {/* About Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-gold font-bold text-xs uppercase tracking-[0.25em] block">
                Who We Are
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest-dark leading-tight">
                About Real Ranch Properties
              </h2>
              <div className="h-1 w-20 bg-gold rounded-full" />
            </div>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light">
              {COMPANY_INFO.description}
            </p>

            {/* Quick Contact & Details Bento Row */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded-xl border border-gold/10 flex gap-3.5 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-2.5 rounded-lg bg-cream text-forest h-fit">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-forest-dark">Headquarters</h4>
                  <p className="text-xs text-gray-500 font-light mt-0.5">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gold/10 flex gap-3.5 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-2.5 rounded-lg bg-cream text-forest h-fit">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-forest-dark">Office Hours</h4>
                  <p className="text-xs text-gray-500 font-light mt-0.5">{COMPANY_INFO.openHours}</p>
                </div>
              </div>
            </div>

            {/* Trust badge highlights */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs uppercase tracking-wider font-bold text-gray-400">Our Pillars of Service:</h4>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <div className="flex items-center gap-2 text-sm text-forest-dark font-medium">
                  <CheckCircle className="w-4 h-4 text-gold" />
                  Plots & Land Verification
                </div>
                <div className="flex items-center gap-2 text-sm text-forest-dark font-medium">
                  <CheckCircle className="w-4 h-4 text-gold" />
                  Luxury Townhomes & Apartments
                </div>
                <div className="flex items-center gap-2 text-sm text-forest-dark font-medium">
                  <CheckCircle className="w-4 h-4 text-gold" />
                  Diaspora Investment Advisory
                </div>
              </div>
            </div>

            <hr className="border-gray-200/60 my-6" />

            {/* Counters/Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {COMPANY_INFO.stats.map((stat, i) => (
                <div 
                  key={i} 
                  className="bg-white p-4 rounded-xl text-center border border-gold/10 shadow-sm"
                >
                  <p className="font-heading text-2xl sm:text-3xl font-extrabold text-forest">{stat.value}</p>
                  <p className="text-[10px] sm:text-xs uppercase tracking-wide text-gray-400 font-bold mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
