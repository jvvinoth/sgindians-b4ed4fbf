export const siteContent = {
  businessName: "SGIndians",
  tagline: "Your Trusted Room Finding Partner in Singapore",
  description: "Professional room finding service helping Indians and expats secure the perfect rental accommodation in Singapore",
  
  hero: {
    title: "Find Your Perfect Room in Singapore",
    subtitle: "Expert room finding and lease negotiation services tailored for Indians and expats",
    description: "Skip the hassle of endless property searches. We connect you with quality rental rooms, negotiate favorable lease terms, and ensure a smooth transition to your new home in Singapore.",
    ctaButton: "Book Free Consultation",
    secondaryButton: "Browse Services",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=800&fit=crop",
    imageAlt: "Modern Singapore apartment interior"
  },

  services: {
    title: "How We Help You Find Home",
    subtitle: "Comprehensive room finding services designed for busy professionals and new arrivals",
    list: [
      {
        title: "Room Finding Service",
        description: "We scout, shortlist, and present quality rooms that match your budget, location preferences, and lifestyle needs. Save time with our curated property selections.",
        icon: "search"
      },
      {
        title: "Lease Negotiation",
        description: "Get the best rental terms possible. We negotiate on your behalf to secure favorable lease conditions, competitive rates, and flexible move-in dates.",
        icon: "handshake"
      },
      {
        title: "Rental Listings",
        description: "Access our exclusive database of verified rental listings across Singapore. From HDB rooms to condo units, find options that fit your needs.",
        icon: "list"
      },
      {
        title: "Relocation Support",
        description: "New to Singapore? We guide you through the entire rental process, from documentation to move-in coordination, ensuring a stress-free experience.",
        icon: "support"
      },
      {
        title: "Tenant Representation",
        description: "Your advocate throughout the rental journey. We handle landlord communications, viewing arrangements, and contract reviews on your behalf.",
        icon: "shield"
      },
      {
        title: "Area Advisory",
        description: "Get insider knowledge on the best neighborhoods for Indian expats. We help you choose areas with community amenities, transport links, and lifestyle compatibility.",
        icon: "map"
      }
    ]
  },

  about: {
    title: "Why Choose SGIndians",
    subtitle: "Expertise you can trust, service you can count on",
    description: "SGIndians was founded to bridge the gap between Indian expats and Singapore's competitive rental market. We understand the unique challenges faced by newcomers and busy professionals trying to secure quality accommodation.",
    stats: [
      {
        value: "500+",
        label: "Successful Placements"
      },
      {
        value: "5+ Years",
        label: "Market Experience"
      },
      {
        value: "95%",
        label: "Client Satisfaction"
      },
      {
        value: "100%",
        label: "Verified Listings"
      }
    ],
    highlights: [
      "Deep understanding of Indian expat needs and preferences",
      "Extensive network of trusted landlords and property owners",
      "Transparent pricing with no hidden fees",
      "Personalized service from consultation to move-in",
      "Bilingual support for seamless communication",
      "Local market expertise across all Singapore districts"
    ],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    imageAlt: "Singapore city skyline"
  },

  process: {
    title: "Our Proven Process",
    subtitle: "From first contact to finding your perfect room in 4 simple steps",
    steps: [
      {
        number: "01",
        title: "Discovery Call",
        description: "We start with a free consultation to understand your requirements, budget, preferred locations, and timeline. Share your must-haves and deal-breakers.",
        duration: "15-30 minutes"
      },
      {
        number: "02",
        title: "Curated Shortlist",
        description: "Based on your criteria, we search our database and network to create a personalized shortlist of rooms. You receive detailed listings with photos, amenities, and proximity info.",
        duration: "2-3 days"
      },
      {
        number: "03",
        title: "Viewings & Negotiation",
        description: "We arrange property viewings at your convenience and accompany you if needed. Once you've chosen, we negotiate lease terms, rental rates, and move-in conditions.",
        duration: "3-7 days"
      },
      {
        number: "04",
        title: "Lease Finalization",
        description: "We review the rental agreement, ensure all terms are clear and fair, coordinate documentation, and support you through signing and move-in preparation.",
        duration: "1-3 days"
      }
    ]
  },

  testimonials: {
    title: "What Our Clients Say",
    subtitle: "Real experiences from Indians and expats we've helped settle in Singapore",
    list: [
      {
        quote: "SGIndians made my relocation seamless. Within a week, I had 5 quality options to choose from, and they negotiated a rent reduction I never would have gotten myself. Highly recommended!",
        author: "Priya Sharma",
        role: "Software Engineer",
        location: "Moved to Tampines"
      },
      {
        quote: "As a first-time expat in Singapore, I was overwhelmed by the rental process. The team guided me through everything, explained all the terms, and found me a great room near my office. Professional and caring service.",
        author: "Rajesh Kumar",
        role: "Financial Analyst",
        location: "Moved to Jurong East"
      },
      {
        quote: "The personalized approach really stood out. They understood I needed a place close to Indian restaurants and temples, and delivered exactly that. The area advice was invaluable.",
        author: "Anjali Menon",
        role: "Healthcare Professional",
        location: "Moved to Little India"
      },
      {
        quote: "Transparent, efficient, and results-driven. SGIndians saved me countless hours of searching and provided options I wouldn't have found on my own. Worth every penny.",
        author: "Vikram Reddy",
        role: "Business Consultant",
        location: "Moved to Queenstown"
      }
    ]
  },

  cta: {
    title: "Ready to Find Your Perfect Room?",
    subtitle: "Book a free consultation today and let us handle the heavy lifting",
    description: "No obligation, no pressure—just expert advice and personalized room finding services designed for Indians and expats in Singapore.",
    buttonText: "Book Free Consultation",
    note: "Average response time: 2 hours during business hours"
  },

  contact: {
    title: "Get In Touch",
    subtitle: "Let's discuss your room finding needs",
    email: "jvvinoth2@gmail.com",
    location: "Singapore",
    serviceArea: "All districts across Singapore",
    form: {
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      phonePlaceholder: "Phone Number (Optional)",
      messagePlaceholder: "Tell us about your room requirements (budget, location preference, move-in date, etc.)",
      submitButton: "Send Message"
    }
  },

  footer: {
    tagline: "Professional room finding services for Indians and expats in Singapore",
    location: "Serving all districts in Singapore",
    email: "jvvinoth2@gmail.com",
    copyright: "© 2024 SGIndians. All rights reserved.",
    links: {
      services: "Services",
      about: "About",
      process: "Our Process",
      testimonials: "Testimonials",
      contact: "Contact"
    }
  }
} as const;

export type SiteContent = typeof siteContent;
