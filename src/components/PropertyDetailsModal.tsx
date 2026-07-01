import React from 'react';
import { X, Calendar, MapPin, Ruler, BedDouble, Bath, CheckSquare, MessageCircleCode, PhoneCall, Compass, Home, Building, Map } from 'lucide-react';
import { Property } from '../types';
import { COMPANY_INFO } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface PropertyDetailsModalProps {
  property: Property | null;
  onClose: () => void;
}

export default function PropertyDetailsModal({ property, onClose }: PropertyDetailsModalProps) {
  if (!property) return null;

  const whatsappMessage = `Hello Real Ranch Properties, I am highly interested in inquiring about "${property.title}" in ${property.location} (Price: ${property.priceLabel}). Please share details and scheduling availability.`;
  const whatsappUrl = `https://wa.me/254727136839?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-forest-dark/80 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.3 }}
          className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden border border-gold/20"
        >
          {/* Header Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-forest-dark/70 hover:bg-gold text-white p-2 rounded-full transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Property Geometric Header Banner with zero photographic assets */}
          <div className="relative bg-gradient-to-br from-forest-dark to-forest p-6 sm:p-8 border-b border-gold/10 overflow-hidden min-h-[160px] flex flex-col justify-end">
            {/* Background design elements */}
            <div className="absolute inset-0 bg-[radial-gradient(#C9A84C_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-10" />
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/5 rounded-full pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-gold/5 rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-4">
              <div className="space-y-2 max-w-xl text-left">
                <span className="bg-gold text-forest-dark font-extrabold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-md inline-block">
                  {property.typeLabel}
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {property.title}
                </h3>
                <p className="text-white/80 text-xs sm:text-sm flex items-center gap-1.5 font-light">
                  <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                  {property.location}
                </p>
              </div>

              {/* Large Iconic Representational Emblem */}
              <div className="p-4 rounded-xl bg-white/10 border border-white/20 text-gold shadow-2xl shrink-0 self-start sm:self-auto">
                {property.type === 'plot' ? (
                  <Compass className="w-8 h-8" />
                ) : property.type === 'land' ? (
                  <Map className="w-8 h-8" />
                ) : property.type === 'commercial' ? (
                  <Building className="w-8 h-8" />
                ) : (
                  <Home className="w-8 h-8" />
                )}
              </div>
            </div>
          </div>

          {/* Modal Content Details */}
          <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
            
            {/* Price & Primary Specs row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <span className="text-xs uppercase font-bold text-gray-400">Total Valuation</span>
                <p className="text-2xl font-extrabold text-forest mt-0.5">{property.priceLabel}</p>
              </div>
              <div className="flex gap-4 items-center">
                <div className="flex items-center gap-1.5 text-sm font-medium bg-cream px-3 py-2 rounded-lg border border-gold/10">
                  <Ruler className="w-4 h-4 text-gold" />
                  <span>{property.size}</span>
                </div>
                {property.bedrooms && (
                  <div className="flex items-center gap-1.5 text-sm font-medium bg-cream px-3 py-2 rounded-lg border border-gold/10">
                    <BedDouble className="w-4 h-4 text-gold" />
                    <span>{property.bedrooms} Beds</span>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex items-center gap-1.5 text-sm font-medium bg-cream px-3 py-2 rounded-lg border border-gold/10">
                    <Bath className="w-4 h-4 text-gold" />
                    <span>{property.bathrooms} Baths</span>
                  </div>
                )}
              </div>
            </div>

            {/* Description Paragraph */}
            <div className="space-y-2">
              <h4 className="font-heading text-lg font-bold text-forest-dark">Property Overview</h4>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                {property.description}
              </p>
            </div>

            {/* Features Checked List */}
            <div className="space-y-3">
              <h4 className="font-heading text-lg font-bold text-forest-dark">Property Highlights & Amenities</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-sm text-gray-700">
                    <CheckSquare className="w-4.5 h-4.5 text-gold shrink-0" />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gated verification warning banner */}
            <div className="p-4 bg-cream rounded-xl border border-gold/20 flex gap-3 text-xs text-gray-600 leading-relaxed">
              <span className="text-xl">📋</span>
              <div>
                <p className="font-bold text-forest-dark mb-0.5">Title Deed Status & Legal Guarantee</p>
                This property has been fully vetted by the Real Ranch Properties legal committee. Clean titles are available for immediate transfer upon purchase completion. Water, utilities, and infrastructure are verified.
              </div>
            </div>

          </div>

          {/* Modal Actions Footer */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3 justify-end items-stretch sm:items-center">
            <a
              id="modal-phone-direct"
              href={`tel:${COMPANY_INFO.phone}`}
              className="py-3 px-5 border border-forest/20 text-forest hover:bg-forest/5 font-semibold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 transition-all"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Call Hotline
            </a>
            <a
              id="modal-whatsapp-direct"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20BA56] text-white py-3 px-6 font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all shadow-md shadow-green-200"
            >
              <MessageCircleCode className="w-4 h-4" />
              Instant WhatsApp Inquiry
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
