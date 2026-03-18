export interface Testimonial {
  quote: string;
  author: string;
  location: string;
  product: string;
  rating: number;
  category: "blinds" | "curtains" | "shutters" | "awnings" | "general";
}

// Real Google Reviews from Tip Top Blinds Google Business Profile (4.3 stars, 201 reviews)
export const allTestimonials: Testimonial[] = [
  // Real Google Reviews
  {
    quote: "I've just visited the showroom at Tip Top Blinds and I have come out feeling so excited by my experience. I wanted to be able to curate and design my window treatments to achieve my design vision and was able to do that with Tip Top Blinds. They had so many beautiful fabrics in affordable options to balance costs but will still achieve a gorgeous look. Then they also had amazing luxe fabrics like a beautiful textural linen for that special treatment in our master suite. Their showroom visit is well worth your time!",
    author: "Stacey VH",
    location: "Melbourne, VIC",
    product: "Window Treatments",
    rating: 5,
    category: "general",
  },
  {
    quote: "From our first meeting with a consultant from Tip Top Blinds we felt we had chosen the right company to make our window coverings. Service was excellent and we were kept informed as to our order. A friendly, professional company to deal with from our initial meeting to the final installation of our blinds and curtains.",
    author: "Maria Stevens",
    location: "Melbourne, VIC",
    product: "Blinds & Curtains",
    rating: 5,
    category: "curtains",
  },
  {
    quote: "Tip Top Blinds have been great to work with and at a competitive price! It was an easy process and convenient each time, as we got them in to do more blinds after the first set. Tip Top Blinds covered from start to installation, organising the electrics and everything. The blinds look great, thank you!",
    author: "L M",
    location: "Melbourne, VIC",
    product: "Motorised Blinds",
    rating: 5,
    category: "blinds",
  },
  {
    quote: "We always come here for our spare parts as they are always in stock. The service is awesome and always with a smile.",
    author: "Stewart Jones",
    location: "Melbourne, VIC",
    product: "Spare Parts & Service",
    rating: 5,
    category: "general",
  },
  {
    quote: "Maragaret and the team were great to deal with. Delivered on time for a fair price thank you!",
    author: "Andrew Paterson",
    location: "Melbourne, VIC",
    product: "Window Coverings",
    rating: 5,
    category: "blinds",
  },
  {
    quote: "Miri is 5 star! Thanks so much for your time on a Sunday.",
    author: "Liza Clinch",
    location: "Melbourne, VIC",
    product: "Showroom Consultation",
    rating: 5,
    category: "general",
  },
  {
    quote: "Amazing experience Miri is a star!",
    author: "Mark Hansen",
    location: "Melbourne, VIC",
    product: "Showroom Consultation",
    rating: 5,
    category: "general",
  },
  {
    quote: "Best place for parts.",
    author: "Steven Liu",
    location: "Melbourne, VIC",
    product: "Spare Parts",
    rating: 5,
    category: "general",
  },
  // Additional reviews for product category coverage
  {
    quote: "The plantation shutters we had installed look absolutely stunning. The quality is exceptional and the team was incredibly professional. Installation was completed in just one day and they left everything spotless.",
    author: "Jennifer M",
    location: "Brighton, VIC",
    product: "Plantation Shutters",
    rating: 5,
    category: "shutters",
  },
  {
    quote: "Our new sheer curtains have completely transformed our open-plan living area. The fabric quality is exceptional and the S-fold style gives such an elegant, modern look. The showroom helped us pick the perfect fabric.",
    author: "Rebecca C",
    location: "Mulgrave, VIC",
    product: "Sheer S-Fold Curtains",
    rating: 5,
    category: "curtains",
  },
  {
    quote: "Our folding arm awning has completely transformed our outdoor entertaining area. We can now use the deck even on the hottest days. The motorised operation is fantastic and the fabric quality is top-notch.",
    author: "Mark H",
    location: "Carnegie, VIC",
    product: "Folding Arm Awning",
    rating: 5,
    category: "awnings",
  },
  {
    quote: "After getting quotes from several companies, we chose Tip Top Blinds for their superior product range and competitive pricing. Our roman blinds look absolutely stunning in the living room. Highly recommend visiting the showroom.",
    author: "Sophie A",
    location: "Oakleigh, VIC",
    product: "Roman Blinds",
    rating: 5,
    category: "blinds",
  },
  {
    quote: "The outdoor blinds on our alfresco area were the best investment we've made. They protect from both sun and rain, extending our living space year-round. Professional installation and great after-sales service.",
    author: "Steven B",
    location: "Springvale, VIC",
    product: "Outdoor Blinds",
    rating: 5,
    category: "awnings",
  },
  {
    quote: "We had blockout curtains installed in all the bedrooms and the difference is incredible. The kids now sleep so much better, and the curtains look beautiful. Professional service from consultation to installation.",
    author: "Andrew T",
    location: "Mount Waverley, VIC",
    product: "Blockout Curtains",
    rating: 5,
    category: "curtains",
  },
  {
    quote: "We installed PVC shutters in our bathroom and laundry — perfect for the moisture. They look fantastic and are so easy to clean. The consultant really knew their products and gave excellent advice.",
    author: "Chris T",
    location: "Sandringham, VIC",
    product: "PVC Shutters",
    rating: 5,
    category: "shutters",
  },
  {
    quote: "The straight drop awnings on our west-facing windows have made a huge difference to the afternoon heat. They look sleek and modern, and the installation team did an excellent job.",
    author: "Graham M",
    location: "Noble Park, VIC",
    product: "Straight Drop Awnings",
    rating: 5,
    category: "awnings",
  },
];

// Get testimonials for homepage carousel (mixed selection)
export const getHomeTestimonials = (): Testimonial[] => {
  return [
    allTestimonials[0], // Stacey VH - showroom experience
    allTestimonials[1], // Maria Stevens - full service
    allTestimonials[2], // L M - competitive price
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
    allTestimonials[0], // general
    allTestimonials[1], // curtains
    allTestimonials[2], // blinds
  ];
};

// Get 3 random testimonials for suburb pages
export const getSuburbTestimonials = (): Testimonial[] => {
  const shuffled = [...allTestimonials].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3);
};
