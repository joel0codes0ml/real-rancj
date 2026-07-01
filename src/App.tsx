/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedProperties from './components/FeaturedProperties';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [searchFilters, setSearchFilters] = useState<{ location: string; type: string; maxPrice: number } | null>(null);

  const handleSearch = (filters: { location: string; type: string; maxPrice: number }) => {
    setSearchFilters(filters);
  };

  const handleClearFilters = () => {
    setSearchFilters(null);
  };

  return (
    <div className="relative min-h-screen bg-cream text-gray-800 flex flex-col justify-between selection:bg-gold/30 selection:text-forest-dark antialiased">
      {/* Sticky header navigation */}
      <Header />
      
      {/* Page Sections Layout */}
      <main className="flex-1">
        <Hero onSearch={handleSearch} />
        <About />
        <FeaturedProperties 
          searchFilters={searchFilters} 
          onClearFilters={handleClearFilters} 
        />
        <WhyChooseUs />
        <Testimonials />
        <ContactForm />
      </main>

      {/* Brand Footer */}
      <Footer />

      {/* Sticky WhatsApp communication shortcut */}
      <WhatsAppButton />
    </div>
  );
}
