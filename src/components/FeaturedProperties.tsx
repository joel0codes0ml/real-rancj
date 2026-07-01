import React, { useState, useMemo } from 'react';
import { MapPin, Ruler, BedDouble, Bath, ArrowUpRight, SlidersHorizontal, RefreshCcw, Compass, Home, Building, Map } from 'lucide-react';
import { Property } from '../types';
import { PROPERTIES } from '../data';
import PropertyDetailsModal from './PropertyDetailsModal';

interface FeaturedPropertiesProps {
  searchFilters: { location: string; type: string; maxPrice: number } | null;
  onClearFilters: () => void;
}

export default function FeaturedProperties({ searchFilters, onClearFilters }: FeaturedPropertiesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const categories = [
    { value: 'all', label: 'All Listings' },
    { value: 'plot', label: 'Plots / Land' },
    { value: 'apartment', label: 'Apartments' },
    { value: 'commercial', label: 'Commercial' },
    { value: 'land', label: 'Investment Land' }
  ];

  // Apply both header filter and search filter logic
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter(property => {
      // 1. Filter by category tabs
      if (selectedCategory !== 'all' && property.type !== selectedCategory) {
        return false;
      }

      // 2. Filter by search widget (if active)
      if (searchFilters) {
        // Location check
        if (searchFilters.location) {
          const searchLoc = searchFilters.location.toLowerCase();
          const propLoc = property.location.toLowerCase();
          const propTitle = property.title.toLowerCase();
          if (!propLoc.includes(searchLoc) && !propTitle.includes(searchLoc)) {
            return false;
          }
        }
        // Type check (if not set to 'any')
        if (searchFilters.type !== 'all' && property.type !== searchFilters.type) {
          return false;
        }
        // Budget check
        if (property.price > searchFilters.maxPrice) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, searchFilters]);

  const hasActiveFilters = searchFilters && (searchFilters.location !== '' || searchFilters.type !== 'all' || searchFilters.maxPrice !== Infinity);

  return (
    <section 
      id="properties" 
      className="py-20 bg-white relative scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-gold font-bold text-xs uppercase tracking-[0.25em] block">
            Premium Listings
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest-dark leading-tight">
            Featured Properties Across Kenya
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto rounded-full" />
          <p className="text-gray-500 text-sm font-light leading-relaxed">
            Discover handpicked, fully verified parcels of land, ready-to-build plots, commercial hubs, and luxury homes carefully chosen for optimal investment value.
          </p>
        </div>

        {/* Filter Navigation Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-100">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 overflow-x-auto scrollbar-hide pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 shrink-0 cursor-pointer ${
                  selectedCategory === cat.value
                    ? 'bg-forest text-white shadow-md shadow-forest/15 border border-forest'
                    : 'bg-cream text-forest-dark hover:bg-forest/5 border border-gold/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-gray-400 self-end md:self-auto">
            <SlidersHorizontal className="w-3.5 h-3.5 text-gold" />
            Showing {filteredProperties.length} of {PROPERTIES.length} listings
          </div>
        </div>

        {/* Search Results Summary Banner */}
        {hasActiveFilters && (
          <div className="my-6 p-4 bg-cream rounded-xl border border-gold/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fadeIn">
            <div className="text-xs text-gray-700">
              <span className="font-bold text-forest mr-1">🔍 Search Results Active:</span>
              {searchFilters?.location && <span>In &quot;<span className="font-semibold">{searchFilters.location}</span>&quot; </span>}
              {searchFilters?.type !== 'all' && <span>Type: <span className="font-semibold">{searchFilters?.type}</span> </span>}
              {searchFilters?.maxPrice !== Infinity && <span>Budget under: <span className="font-semibold">KES {searchFilters?.maxPrice.toLocaleString()}</span></span>}
            </div>
            <button
              onClick={onClearFilters}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gold/20 text-xs font-semibold text-forest hover:bg-forest hover:text-white transition-all cursor-pointer self-start sm:self-auto"
            >
              <RefreshCcw className="w-3 h-3" />
              Reset All Filters
            </button>
          </div>
        )}

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {filteredProperties.map((property) => (
              <article
                id={`property-card-${property.id}`}
                key={property.id}
                className="bg-white rounded-2xl overflow-hidden border border-gold/10 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
              >
                {/* Image Wrap - Replaced with pristine geometric brand headers */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-forest-dark to-forest flex items-center justify-center p-6 border-b border-gold/10">
                  <span className="absolute top-4 left-4 z-10 bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-md">
                    {property.typeLabel}
                  </span>
                  
                  {property.featured && (
                    <span className="absolute top-4 right-4 z-10 bg-gold text-forest-dark font-extrabold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-md shadow-md">
                      Highly Popular
                    </span>
                  )}

                  {/* Elegant floating circles for premium touch */}
                  <div className="absolute inset-0 bg-[radial-gradient(#C9A84C_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-10" />
                  <div className="absolute -top-12 -left-12 w-32 h-32 bg-white/5 rounded-full pointer-events-none" />
                  <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-gold/5 rounded-full pointer-events-none" />

                  {/* Centered Premium Vector Representation */}
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <div className="p-4 rounded-full bg-white/10 border border-white/20 shadow-xl text-gold group-hover:scale-110 transition-transform duration-300">
                      {property.type === 'plot' ? (
                        <Compass className="w-10 h-10" />
                      ) : property.type === 'land' ? (
                        <Map className="w-10 h-10" />
                      ) : property.type === 'commercial' ? (
                        <Building className="w-10 h-10" />
                      ) : (
                        <Home className="w-10 h-10" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Content Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 font-light">
                      <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span className="truncate">{property.location}</span>
                    </div>

                    <h3 className="font-heading text-lg font-bold text-forest-dark group-hover:text-forest transition-colors line-clamp-1">
                      {property.title}
                    </h3>

                    <p className="text-xs text-gray-500 line-clamp-2 font-light leading-relaxed">
                      {property.description}
                    </p>
                  </div>

                  {/* Amenities Row */}
                  <div className="flex gap-4 items-center border-t border-b border-gray-50 py-3 text-xs text-gray-500 font-medium">
                    <div className="flex items-center gap-1.5">
                      <Ruler className="w-3.5 h-3.5 text-gold" />
                      <span>{property.size}</span>
                    </div>
                    {property.bedrooms && (
                      <div className="flex items-center gap-1.5">
                        <BedDouble className="w-3.5 h-3.5 text-gold" />
                        <span>{property.bedrooms} Beds</span>
                      </div>
                    )}
                    {property.bathrooms && (
                      <div className="flex items-center gap-1.5">
                        <Bath className="w-3.5 h-3.5 text-gold" />
                        <span>{property.bathrooms} Baths</span>
                      </div>
                    )}
                  </div>

                  {/* Card Footer Valuation & CTA */}
                  <div className="flex items-center justify-between gap-2 pt-2">
                    <div>
                      <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400">Buying Value</p>
                      <p className="text-lg font-extrabold text-forest">{property.priceLabel}</p>
                    </div>

                    <button
                      onClick={() => setSelectedProperty(property)}
                      className="bg-cream hover:bg-gold hover:text-forest-dark border border-gold/20 text-forest font-bold text-[10px] uppercase tracking-widest px-3.5 py-2.5 rounded-lg flex items-center gap-1 transition-all cursor-pointer"
                    >
                      View Details
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty search fallbacks */
          <div className="text-center py-16 bg-cream rounded-2xl border border-dashed border-gold/30 mt-10 space-y-3">
            <span className="text-3xl block">📋</span>
            <p className="font-heading text-xl font-bold text-forest-dark">No Matching Properties Found</p>
            <p className="text-sm text-gray-500 max-w-sm mx-auto font-light">
              We couldn&apos;t find any properties matching your exact criteria. Try resetting the filters or broadening your search criteria.
            </p>
            <button
              onClick={onClearFilters}
              className="mt-2 bg-forest hover:bg-forest-light text-white font-bold text-xs uppercase tracking-widest px-4 py-2.5 rounded-lg transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Property Details Overlay Modal */}
      <PropertyDetailsModal 
        property={selectedProperty} 
        onClose={() => setSelectedProperty(null)} 
      />
    </section>
  );
}
