import React from 'react';
import { WHY_CHOOSE_US_ITEMS } from '../data';

export default function WhyChooseUs() {
  return (
    <section 
      id="why-choose-us" 
      className="py-20 bg-forest text-white relative overflow-hidden"
    >
      {/* Visual background decorations */}
      <div className="absolute top-0 left-0 w-1/4 h-1/4 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Why Choose Us text points */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <span className="text-gold font-bold text-xs uppercase tracking-[0.25em] block">
                Our Advantage
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
                Why Partners Choose Real Ranch
              </h2>
              <div className="h-1 w-20 bg-gold rounded-full" />
              <p className="text-white/70 text-sm max-w-xl font-light pt-2">
                Buying real estate in Kenya requires a partner you can trust implicitly. Here is how we guarantee absolute peace of mind for every transaction.
              </p>
            </div>

            {/* Why Choose Us Items list */}
            <div className="grid sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_US_ITEMS.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-white/5 border border-white/10 p-5 rounded-xl hover:bg-white/10 hover:border-gold/30 transition-all duration-300"
                >
                  <div className="text-3xl mb-3 h-12 w-12 rounded-lg bg-gold/15 flex items-center justify-center border border-gold/25">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-base text-gold font-heading">{item.title}</h3>
                  <p className="text-xs text-white/80 font-light mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Replaced with an elegant text-centric Investment Guarantee Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="w-full max-w-[420px] rounded-2xl bg-white/[0.04] border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-xl pointer-events-none" />
              
              <div className="space-y-3">
                <span className="text-gold font-bold text-xs uppercase tracking-[0.25em] block">
                  Peace of Mind
                </span>
                <h3 className="font-heading text-2xl font-bold text-white">Investment Safety</h3>
                <p className="text-xs text-white/80 font-light leading-relaxed">
                  Real Ranch Properties is fully registered and compliant with the land laws of Kenya. We protect your funds with direct secure lawyer-to-lawyer escrow pipelines.
                </p>
              </div>

              <div className="h-[1px] bg-white/10" />

              <ul className="space-y-3 text-xs text-white/90">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                  Lawyer-certified title search reports
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                  Regulated Escrow trust accounts
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                  Transparent site visit protocol
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                  Safe online document tracking
                </li>
              </ul>

              <div className="h-[1px] bg-white/10" />

              <div className="text-center">
                <p className="text-[10px] uppercase tracking-wider text-white/50 font-bold">Trusted by 120+ Diaspora Families</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
