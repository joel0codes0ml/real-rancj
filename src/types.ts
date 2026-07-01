export interface Property {
  id: string;
  title: string;
  location: string;
  price: number; // in KES
  priceLabel: string; // e.g. "KES 3,500,000" or "KES 85,000 / month"
  type: 'plot' | 'apartment' | 'commercial' | 'land';
  typeLabel: string;
  size: string;
  bedrooms?: number;
  bathrooms?: number;
  image: string;
  description: string;
  features: string[];
  featured: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  image: string;
  rating: number;
}

export interface ContactInquiry {
  name: string;
  phone: string;
  email: string;
  propertyInterest: string;
  message: string;
}
