import { Property, Testimonial } from './types';

export const COMPANY_INFO = {
  name: "Real Ranch Properties",
  tagline: "Find Your Perfect Property in Kenya",
  subtext: "Trusted real estate consultancy in Nairobi — premium plots, modern homes, and lucrative investment properties across Kenya.",
  address: "Venus Complex, Nairobi, Kenya",
  phone: "+254 727 136839",
  whatsapp: "+254727136839",
  email: "info@realranchproperties.co.ke",
  openHours: "Open 24 hours, 7 days a week",
  description: "Real Ranch Properties is a leading real estate consultancy in Nairobi, helping Kenyans and international investors find, buy, and sell properties across Kenya — from vibrant city apartments to high-potential rural plots. We are known for our reliability, high professionalism, and deep knowledge of the Kenyan property market.",
  stats: [
    { label: "Happy Clients", value: "500+" },
    { label: "Verified Plots", value: "120+" },
    { label: "Years Experience", value: "8+" },
    { label: "Available Support", value: "24/7" }
  ]
};

export const PROPERTIES: Property[] = [
  {
    id: "prop-modern-villa",
    title: "Ultra-Modern 5-Bedroom Glass Villa",
    location: "Westlands, Nairobi",
    price: 32000000,
    priceLabel: "KES 32,000,000",
    type: "apartment",
    typeLabel: "Luxury Villa",
    size: "4,500 sq ft",
    bedrooms: 5,
    bathrooms: 5.5,
    image: "/src/assets/images/prop_modern_glass_villa_1782293992231.jpg",
    description: "An architectural masterpiece in the heart of Westlands. This stunning multi-story luxury villa features full-height structural glass window panels, a spacious rooftop terrace, open-concept lounge, high-speed fiber connectivity, state-of-the-art fitted kitchen, and robust perimeter security.",
    features: ["Grand Glass Facade", "Rooftop Terrace & Lounge", "Master Suite with Jacuzzi", "Dedicated 24/7 Guard Guardhouse"],
    featured: true
  },
  {
    id: "prop-orange-townhouse",
    title: "Premium 4-Bedroom Townhouse + DSQ",
    location: "Syokimau, Mombasa Road",
    price: 13500000,
    priceLabel: "KES 13,500,000",
    type: "apartment",
    typeLabel: "Townhouse",
    size: "2,400 sq ft",
    bedrooms: 4,
    bathrooms: 4,
    image: "/src/assets/images/prop_townhouse_orange_1782293937398.jpg",
    description: "Elegant contemporary townhouse in a prime gated estate. Features beautiful terracotta-orange brick trim accents, high ceilings, spacious en-suite bedrooms, private back garden lawn, and exceptional proximity to the SGR Nairobi Terminus and Mombasa Road.",
    features: ["Terracotta Accent Architecture", "Spacious Private Garden", "Gated Estate with Borehole", "Secure Parking for 3 Cars"],
    featured: true
  },
  {
    id: "prop-ruiru-plots",
    title: "Ruiru Kamakis Secure Residential Plots",
    location: "Ruiru Kamakis, Eastern Bypass",
    price: 2950000,
    priceLabel: "KES 2,950,000",
    type: "plot",
    typeLabel: "Plot / Land",
    size: "50 x 100 ft",
    image: "/src/assets/images/prop_concrete_gate_1782293977036.jpg",
    description: "Premium fully verified 1/8 acre residential plots situated within an secure gated compound. Secured by a solid perimeter stone wall and a majestic grand black iron security gate with elegant gold accents. Water, electricity, and ready individual title deeds are in place.",
    features: ["Grand Black Iron Security Gate", "Solid Perimeter Stone Wall", "Individual Title Deed Ready", "Fast-growing Gated Community"],
    featured: true
  },
  {
    id: "prop-kilimani-apartment",
    title: "Luxury Penthouse with Balcony Views",
    location: "Kilimani, Nairobi",
    price: 15800000,
    priceLabel: "KES 15,800,000",
    type: "apartment",
    typeLabel: "Apartment",
    size: "2,100 sq ft",
    bedrooms: 3,
    bathrooms: 3.5,
    image: "/src/assets/images/prop_balcony_view_1782293959234.jpg",
    description: "Outstanding luxury 3-bedroom apartment on high floor. Features an exquisite modern balcony with stainless steel and glass railings, offering beautiful panoramic views of Kilimani's green pine canopies and the city. Equipped with premium teak fittings and a modern fitted kitchen.",
    features: ["Teak and Glass Balcony Railings", "Panoramic Tree-canopy Views", "Heated Pool & Fitness Center", "Full Power Backup Generator"],
    featured: true
  },
  {
    id: "prop-modern-kitchen-suite",
    title: "Executive Apartment with Premium Kitchen",
    location: "Kileleshwa, Nairobi",
    price: 11950000,
    priceLabel: "KES 11,950,000",
    type: "apartment",
    typeLabel: "Apartment",
    size: "1,650 sq ft",
    bedrooms: 2,
    bathrooms: 2,
    image: "/src/assets/images/prop_kitchen_interior_1782294014036.jpg",
    description: "A meticulously finished 2-bedroom executive apartment featuring a beautiful premium kitchen. Built with rich mahogany-finish wood cabinetry, sleek black granite countertops, a built-in pantry, and a sunlit utility balcony, making it an entertainer's dream.",
    features: ["Black Granite Countertops", "Solid Mahogany Wood Cabinets", "Under-cabinet Accent Lighting", "Dedicated Dry Utility Area"],
    featured: false
  },
  {
    id: "prop-luxury-living-suite",
    title: "Scenic Family Residence with Velvet Lounge",
    location: "Lavington, Nairobi",
    price: 21000000,
    priceLabel: "KES 21,000,000",
    type: "apartment",
    typeLabel: "Resort Home",
    size: "3,100 sq ft",
    bedrooms: 4,
    bathrooms: 4.5,
    image: "/src/assets/images/prop_living_interior_1782294047341.jpg",
    description: "Indulge in spacious Lavington living with this high-end family residence. Featuring an exquisite main lounge set styled with plush green velvet sofa suites, customized accent wallpaper panels, warm chandeliers, and giant windows overlooking manicured gardens.",
    features: ["Plush Green Velvet Lounge Area", "Polished Hardwood Floors", "Private Family Media Room", "Ample Natural Lighting"],
    featured: false
  },
  {
    id: "prop-nanyuki-land",
    title: "Agribusiness & Speculative Investment Land",
    location: "Nanyuki, Mount Kenya Region",
    price: 4500000,
    priceLabel: "KES 4,500,000",
    type: "land",
    typeLabel: "Investment Land",
    size: "5.0 Acres",
    image: "/src/assets/images/prop_dining_interior_1782294030226.jpg",
    description: "Stunning, high-potential 5-acre agricultural parcel offering panoramic mountain vistas. The property features a pristine dining cabin and farmhouse, making it a perfect retirement homestead or high-yield vacation rental retreat near the highway.",
    features: ["Farmhouse Dining Cabin Included", "Panoramic Mount Kenya Views", "Red Volcanic Fertile Soil", "Freehold Individual Title Deed"],
    featured: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "John M.",
    location: "Ruiru, Kenya",
    quote: "Very reliable agent. Just purchased a premium property in Ruiru with them. The land verification process was completely transparent, and they guided me through the title deed transfer seamlessly.",
    image: "/src/assets/images/client_portrait_1_1782291811301.jpg",
    rating: 5
  },
  {
    id: "test-2",
    name: "Grace W.",
    location: "Nairobi, Kenya",
    quote: "Get property deals easier with Real Ranch Properties! Their team is professional, highly responsive, and possesses a profound understanding of prime Nairobi locations. Highly recommended for diaspora investors.",
    image: "/src/assets/images/client_portrait_2_1782291825383.jpg",
    rating: 5
  },
  {
    id: "test-3",
    name: "David K.",
    location: "Nakuru, Kenya",
    quote: "I love their professionalism and how they guide you through every step. As a first-time land buyer, I had a lot of doubts, but their 24/7 team gave me clear consultancy and honest answers.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    rating: 5
  }
];

export const WHY_CHOOSE_US_ITEMS = [
  {
    icon: "🏆",
    title: "Trusted & Reliable",
    description: "Every deal goes through meticulous verification. We ensure clean title deeds, zero disputes, and straightforward, safe transactions."
  },
  {
    icon: "📍",
    title: "Prime Locations",
    description: "Curated high-potential properties across Nairobi, Ruiru, Nanyuki, and surrounding high-growth corridors in Kenya."
  },
  {
    icon: "💬",
    title: "24/7 Support",
    description: "Our consultancy lines and dedicated WhatsApp support are active round-the-clock. We are always here to answer your queries."
  },
  {
    icon: "📋",
    title: "Full Consultancy",
    description: "End-to-end guidance from property viewing, legal paperwork verification, banking assistance, to final title hand-over."
  }
];
