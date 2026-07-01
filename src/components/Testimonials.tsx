import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section 
      id="testimonials" 
      className="py-20 bg-cream relative overflow-hidden"
    >
      {/* Decorative quotes background watermark */}
      <div className="absolute top-10 right-10 text-gold/5 pointer-events-none">
        <Quote className="w-64 h-64 rotate-180" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold font-bold text-xs uppercase tracking-[0.25em] block">
            Testimonials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest-dark leading-tight">
            Loved by Kenyans, Trusted Globally
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto rounded-full" />
          <p className="text-gray-500 text-sm font-light leading-relaxed">
            Real Ranch Properties values relationships above all. Hear directly from some of our valued clients who secured their piece of Kenya with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white p-8 rounded-2xl border border-gold/10 shadow-xl shadow-forest/5 flex flex-col justify-between relative group hover:border-gold/30 transition-all duration-300"
            >
              {/* Star Rating & Quote Mark Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-gold/20" />
              </div>

              {/* Quote Content */}
              <blockquote className="text-sm text-gray-600 italic font-light leading-relaxed mb-6 flex-1">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <hr className="border-gray-150 my-4" />

              {/* Client Initials Circle & Details */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-forest text-white border-2 border-gold shrink-0 flex items-center justify-center font-heading font-bold text-sm tracking-wider shadow-sm">
                  {testimonial.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .substring(0, 2)}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-forest-dark">{testimonial.name}</h4>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-gold">{testimonial.location}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
