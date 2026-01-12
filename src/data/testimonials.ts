export interface Testimonial {
  quote: string;
  author: string;
  location: string;
  product: string;
  rating: number;
  category: "blinds" | "curtains" | "shutters" | "awnings" | "general";
}

// Comprehensive testimonials - update these with real Google reviews when available
export const allTestimonials: Testimonial[] = [
  // Blinds testimonials
  {
    quote: "Absolutely thrilled with our new roller blinds! The team was professional from start to finish. They helped us choose the perfect blockout fabric for the bedrooms, and the motorised option has been a game-changer. Highly recommend Tip Top Blinds!",
    author: "Michael & Karen Patterson",
    location: "Clayton, VIC",
    product: "Motorised Roller Blinds",
    rating: 5,
    category: "blinds",
  },
  {
    quote: "We had venetian blinds installed throughout our home and couldn't be happier. The quality is outstanding and they've transformed the look of every room. The installation team was punctual and left everything spotless.",
    author: "David Nguyen",
    location: "Glen Waverley, VIC",
    product: "Venetian Blinds",
    rating: 5,
    category: "blinds",
  },
  {
    quote: "After getting quotes from five different companies, we chose Tip Top Blinds for their superior product range and competitive pricing. Our roman blinds look absolutely stunning in the living room.",
    author: "Sophie Anderson",
    location: "Oakleigh, VIC",
    product: "Roman Blinds",
    rating: 5,
    category: "blinds",
  },
  {
    quote: "The honeycomb blinds we purchased have made such a difference to our energy bills. They keep the house cool in summer and warm in winter. Great advice from the consultant and flawless installation.",
    author: "James & Emily Watson",
    location: "Chadstone, VIC",
    product: "Honeycomb Blinds",
    rating: 5,
    category: "blinds",
  },

  // Curtains testimonials
  {
    quote: "Our new sheer curtains have completely transformed our open-plan living area. The fabric quality is exceptional and the S-fold style gives such an elegant, modern look. Couldn't be happier with the result!",
    author: "Rebecca Chen",
    location: "Mulgrave, VIC",
    product: "Sheer S-Fold Curtains",
    rating: 5,
    category: "curtains",
  },
  {
    quote: "We had blockout curtains installed in all the bedrooms and the difference is incredible. The kids now sleep so much better, and the curtains look beautiful. Professional service from consultation to installation.",
    author: "Andrew & Lisa Thompson",
    location: "Mount Waverley, VIC",
    product: "Blockout Curtains",
    rating: 5,
    category: "curtains",
  },
  {
    quote: "The pinch pleat curtains in our formal dining room are absolutely gorgeous. Tip Top Blinds helped us select the perfect fabric to complement our décor. Their attention to detail is second to none.",
    author: "Margaret Williams",
    location: "Bentleigh, VIC",
    product: "Pinch Pleat Curtains",
    rating: 5,
    category: "curtains",
  },
  {
    quote: "From the initial consultation to the final installation, the experience was seamless. Our motorised curtains work perfectly and the fabric quality exceeded our expectations. Worth every cent!",
    author: "Robert & Susan Lee",
    location: "Dingley Village, VIC",
    product: "Motorised Curtains",
    rating: 5,
    category: "curtains",
  },

  // Shutters testimonials
  {
    quote: "Our plantation shutters are absolutely stunning! They've added so much value to our home and the quality is exceptional. The team was incredibly professional and the installation was completed in just one day.",
    author: "Jennifer Martinez",
    location: "Brighton, VIC",
    product: "Basswood Plantation Shutters",
    rating: 5,
    category: "shutters",
  },
  {
    quote: "We installed PVC shutters in our bathroom and laundry - perfect for the moisture. They look fantastic and are so easy to clean. The consultant really knew their products and gave excellent advice.",
    author: "Chris & Amanda Taylor",
    location: "Sandringham, VIC",
    product: "PVC Shutters",
    rating: 5,
    category: "shutters",
  },
  {
    quote: "The bifold shutters on our large windows are a showstopper. Every visitor comments on how beautiful they look. Tip Top Blinds managed the custom sizing perfectly. Highly recommend!",
    author: "Daniel O'Brien",
    location: "Cheltenham, VIC",
    product: "Bifold Shutters",
    rating: 5,
    category: "shutters",
  },
  {
    quote: "After 70+ years in business, you can tell these guys really know shutters. The quality of our aluminium shutters is outstanding and they've held up beautifully to the Australian sun.",
    author: "Helen & Peter Clarke",
    location: "Moorabbin, VIC",
    product: "Aluminium Shutters",
    rating: 5,
    category: "shutters",
  },

  // Awnings testimonials
  {
    quote: "Our folding arm awning has completely transformed our outdoor entertaining area. We can now use the deck even on the hottest days. The motorised operation is fantastic and the fabric quality is top-notch.",
    author: "Mark & Catherine Hughes",
    location: "Carnegie, VIC",
    product: "Folding Arm Awning",
    rating: 5,
    category: "awnings",
  },
  {
    quote: "The outdoor blinds on our alfresco area were the best investment we've made. They protect from both sun and rain, extending our living space year-round. Professional installation and great after-sales service.",
    author: "Steven Brooks",
    location: "Springvale, VIC",
    product: "Outdoor Blinds",
    rating: 5,
    category: "awnings",
  },
  {
    quote: "We love our new café blinds! They've turned our verandah into an all-weather room. The clear PVC gives us beautiful views while keeping out the wind and rain. Fantastic product and service.",
    author: "Nicole & Tony Rossi",
    location: "Keysborough, VIC",
    product: "Café Blinds",
    rating: 5,
    category: "awnings",
  },
  {
    quote: "The straight drop awnings on our west-facing windows have made a huge difference to the afternoon heat. They look sleek and modern, and the installation team did an excellent job.",
    author: "Graham Mitchell",
    location: "Noble Park, VIC",
    product: "Straight Drop Awnings",
    rating: 5,
    category: "awnings",
  },
];

// Get testimonials for homepage carousel (mixed selection)
export const getHomeTestimonials = (): Testimonial[] => {
  return [
    allTestimonials.find(t => t.category === "shutters")!,
    allTestimonials.find(t => t.category === "curtains")!,
    allTestimonials.find(t => t.category === "blinds")!,
  ];
};

// Get testimonials by category
export const getTestimonialsByCategory = (category: Testimonial["category"]): Testimonial[] => {
  return allTestimonials.filter(t => t.category === category);
};

// Get featured testimonials for product/suburb pages (3 mixed reviews)
export const getFeaturedTestimonials = (productCategory?: string): Testimonial[] => {
  if (productCategory) {
    const categoryMap: Record<string, Testimonial["category"]> = {
      "blinds": "blinds",
      "curtains": "curtains",
      "shutters": "shutters",
      "awnings": "awnings",
    };
    
    const category = categoryMap[productCategory];
    if (category) {
      const categoryTestimonials = allTestimonials.filter(t => t.category === category);
      return categoryTestimonials.slice(0, 3);
    }
  }
  
  // Return a mix if no specific category
  return [
    allTestimonials[0], // blinds
    allTestimonials[4], // curtains
    allTestimonials[8], // shutters
  ];
};

// Get 3 random testimonials for suburb pages
export const getSuburbTestimonials = (): Testimonial[] => {
  const shuffled = [...allTestimonials].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3);
};
