import blindsImage from "@/assets/blinds-living.jpg";
import curtainsImage from "@/assets/curtains-dining.jpg";
import shuttersImage from "@/assets/shutters-bedroom.jpg";
import awningsImage from "@/assets/awnings-outdoor.jpg";

export interface SubProduct {
  slug: string;
  name: string;
  description: string;
  features: string[];
  idealFor: string[];
}

export interface ProductCategory {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  image: string;
  benefits: string[];
  subProducts: SubProduct[];
  idealFor: string[];
}

export const productCategories: ProductCategory[] = [
  {
    name: "Blinds",
    slug: "blinds",
    tagline: "Contemporary Elegance, Precise Control",
    description: "Our premium blinds collection offers the perfect blend of style and functionality. From sleek roller blinds to classic venetians, each product is custom-made to your exact specifications using only the finest materials.",
    image: blindsImage,
    benefits: [
      "Precise light control and privacy",
      "Wide range of fabrics and finishes",
      "Motorisation options available",
      "Easy to clean and maintain",
      "Child-safe designs",
    ],
    idealFor: ["Living rooms", "Bedrooms", "Home offices", "Commercial spaces"],
    subProducts: [
      {
        slug: "roller-blinds",
        name: "Roller Blinds",
        description: "Sleek and versatile, our roller blinds offer a clean, minimalist aesthetic with excellent light control. Available in a stunning range of fabrics from sheer to complete blockout, they're the perfect solution for modern Australian homes.",
        features: [
          "Smooth, quiet operation",
          "Available in sheer, translucent, and blockout",
          "Motorisation and smart home integration",
          "Chain-free and cord-free options for child safety",
          "Wide range of designer fabrics",
          "Custom sizing for any window",
        ],
        idealFor: ["Modern living areas", "Bedrooms", "Home offices", "Children's rooms"],
      },
      {
        slug: "venetian-blinds",
        name: "Venetian Blinds",
        description: "Classic and timeless, our venetian blinds feature horizontal slats that tilt to give you precise control over light and privacy. Choose from premium timber, aluminium, or PVC options.",
        features: [
          "Adjustable slats for precise light control",
          "Available in timber, aluminium, and PVC",
          "Wide range of colours and finishes",
          "Durable and easy to clean",
          "Privacy without blocking all light",
          "Moisture-resistant options for wet areas",
        ],
        idealFor: ["Offices", "Kitchens", "Bathrooms", "Heritage homes"],
      },
      {
        slug: "vertical-blinds",
        name: "Vertical Blinds",
        description: "Ideal for sliding doors and large windows, vertical blinds offer excellent light control and a contemporary look. Our collection features premium fabrics and smooth operating mechanisms.",
        features: [
          "Perfect for wide windows and sliding doors",
          "180-degree rotation for light control",
          "Smooth, quiet track system",
          "Easy to maintain and clean",
          "Available in fabric, PVC, and aluminium",
          "Link or unlink vanes as needed",
        ],
        idealFor: ["Sliding doors", "Large windows", "Office spaces", "Commercial environments"],
      },
      {
        slug: "roman-blinds",
        name: "Roman Blinds",
        description: "Elegant and sophisticated, roman blinds fold into beautiful horizontal pleats when raised. They combine the softness of curtains with the practicality of blinds, adding warmth to any interior.",
        features: [
          "Elegant fabric folds when raised",
          "Soft, luxurious appearance",
          "Available in lined and unlined options",
          "Blockout and sheer fabrics available",
          "Motorisation compatible",
          "Custom made to your exact measurements",
        ],
        idealFor: ["Living rooms", "Bedrooms", "Dining rooms", "Feature windows"],
      },
      {
        slug: "honeycomb-blinds",
        name: "Honeycomb Blinds",
        description: "Also known as cellular blinds, our honeycomb blinds feature a unique cellular structure that provides exceptional insulation. They help reduce energy costs while adding style to your home.",
        features: [
          "Superior thermal insulation",
          "Energy efficient - reduce heating and cooling costs",
          "Available in single and double cell",
          "Soft, diffused light",
          "Variety of opacity levels",
          "Day/night options available",
        ],
        idealFor: ["Bedrooms", "Nurseries", "Climate control priority areas", "Energy-conscious homes"],
      },
      {
        slug: "panel-glide-blinds",
        name: "Panel Glide Blinds",
        description: "Modern and sleek, panel glide blinds feature large fabric panels that slide smoothly on a track. Perfect for wide openings and as a stylish room divider.",
        features: [
          "Large, seamless fabric panels",
          "Smooth sliding operation",
          "Perfect for wide windows and bi-fold doors",
          "Can be used as room dividers",
          "Multiple panel configurations",
          "Wide range of fabrics and colours",
        ],
        idealFor: ["Bi-fold doors", "Large openings", "Room dividers", "Open-plan living"],
      },
    ],
  },
  {
    name: "Curtains",
    slug: "curtains",
    tagline: "Timeless Luxury, Effortless Style",
    description: "Transform your interiors with our exquisite curtain collection. From flowing sheers to opulent drapes, our curtains add warmth, texture, and sophistication to any space. Each piece is crafted with meticulous attention to detail.",
    image: curtainsImage,
    benefits: [
      "Superior insulation properties",
      "Extensive fabric library",
      "Custom heading styles",
      "Blockout and sheer options",
      "Professional track systems",
    ],
    idealFor: ["Living areas", "Master bedrooms", "Dining rooms", "Media rooms"],
    subProducts: [
      {
        slug: "sheer-curtains",
        name: "Sheer Curtains",
        description: "Light and ethereal, our sheer curtains filter natural light beautifully while providing daytime privacy. They create an elegant, airy atmosphere in any room.",
        features: [
          "Soft, diffused natural light",
          "Daytime privacy",
          "Creates sense of space",
          "UV protection for furniture",
          "Pairs beautifully with blockout curtains",
          "Various textures and weaves available",
        ],
        idealFor: ["Living rooms", "Dining areas", "Formal spaces", "Light-filled rooms"],
      },
      {
        slug: "blockout-curtains",
        name: "Blockout Curtains",
        description: "Our premium blockout curtains offer complete light control and privacy. Perfect for bedrooms and media rooms, they also provide excellent thermal insulation.",
        features: [
          "Complete light blocking",
          "Superior thermal insulation",
          "Noise reduction properties",
          "Total privacy",
          "Energy efficient",
          "Wide range of colours and textures",
        ],
        idealFor: ["Bedrooms", "Media rooms", "Nurseries", "Shift workers' rooms"],
      },
      {
        slug: "s-fold-curtains",
        name: "S-Fold Curtains",
        description: "Also known as wave fold or ripple fold, S-fold curtains create a contemporary, flowing look with consistent, soft waves. They're perfect for modern interiors.",
        features: [
          "Contemporary wave aesthetic",
          "Consistent, even folds",
          "Smooth gliding operation",
          "Works with sheer and blockout fabrics",
          "Ideal for floor-to-ceiling windows",
          "Motorisation compatible",
        ],
        idealFor: ["Modern homes", "Floor-to-ceiling windows", "Open-plan living", "Minimalist interiors"],
      },
      {
        slug: "pinch-pleat-curtains",
        name: "Pinch Pleat Curtains",
        description: "A classic and elegant choice, pinch pleat curtains feature fabric gathered into pleats at regular intervals. This traditional heading style adds sophistication to any room.",
        features: [
          "Classic, elegant appearance",
          "Structured, tailored look",
          "Various pleat styles available",
          "Full, luxurious draping",
          "Suitable for formal and casual spaces",
          "Premium craftsmanship",
        ],
        idealFor: ["Formal living rooms", "Master bedrooms", "Dining rooms", "Traditional homes"],
      },
      {
        slug: "eyelet-curtains",
        name: "Eyelet Curtains",
        description: "Contemporary and stylish, eyelet curtains feature metal rings punched through the fabric header, creating soft, even folds. Easy to install and operate.",
        features: [
          "Modern, casual style",
          "Easy to open and close",
          "Even, structured folds",
          "Simple rod installation",
          "Available in various fabrics",
          "Affordable luxury",
        ],
        idealFor: ["Casual living spaces", "Bedrooms", "Rental properties", "Easy-update rooms"],
      },
      {
        slug: "motorised-curtains",
        name: "Motorised Curtains",
        description: "Experience the ultimate in luxury and convenience with our motorised curtain systems. Control your curtains with the touch of a button, remote control, or smart home integration.",
        features: [
          "Effortless operation",
          "Smart home integration",
          "Timer and scheduling options",
          "Quiet, smooth motors",
          "Works with all curtain styles",
          "Battery and hardwired options",
        ],
        idealFor: ["High windows", "Large openings", "Smart homes", "Luxury residences"],
      },
    ],
  },
  {
    name: "Shutters",
    slug: "shutters",
    tagline: "Classic Beauty, Enduring Quality",
    description: "Our plantation shutters are the epitome of timeless elegance. Hand-crafted from premium materials, they offer exceptional light control, privacy, and a sophisticated aesthetic that enhances any architectural style.",
    image: shuttersImage,
    benefits: [
      "Adds value to your home",
      "Outstanding durability",
      "Excellent light control",
      "Easy maintenance",
      "Timeless aesthetic appeal",
    ],
    idealFor: ["Heritage homes", "Modern residences", "Bathrooms", "Kitchen windows"],
    subProducts: [
      {
        slug: "basswood-shutters",
        name: "Basswood Shutters",
        description: "Premium basswood shutters offer natural beauty and exceptional quality. Lightweight yet strong, they feature beautiful grain patterns and are perfect for interior spaces.",
        features: [
          "Natural timber beauty",
          "Lightweight and durable",
          "Beautiful grain patterns",
          "Multiple stain and paint options",
          "Excellent insulation",
          "Hand-crafted quality",
        ],
        idealFor: ["Living rooms", "Bedrooms", "Dining rooms", "Feature windows"],
      },
      {
        slug: "pvc-shutters",
        name: "PVC Shutters",
        description: "Waterproof and low-maintenance, our PVC shutters are perfect for high-moisture areas. They offer the classic shutter look with exceptional durability.",
        features: [
          "100% waterproof",
          "Termite and rot resistant",
          "Easy to clean",
          "UV stable",
          "Budget-friendly",
          "Classic white finish",
        ],
        idealFor: ["Bathrooms", "Laundries", "Kitchens", "Coastal properties"],
      },
      {
        slug: "aluminium-shutters",
        name: "Aluminium Shutters",
        description: "Designed for outdoor use, our aluminium shutters withstand the harshest Australian conditions. They're perfect for patios, balconies, and exterior windows.",
        features: [
          "Weather-resistant",
          "Powder-coated finishes",
          "Strong and durable",
          "Low maintenance",
          "Security benefits",
          "Wide range of colours",
        ],
        idealFor: ["Outdoor areas", "Patios", "Balconies", "Exterior windows"],
      },
      {
        slug: "bifold-shutters",
        name: "Bi-fold Shutters",
        description: "Ideal for large openings, our bi-fold shutters fold back neatly to open up your space. They combine functionality with elegant design.",
        features: [
          "Opens up completely",
          "Perfect for large openings",
          "Flexible configuration",
          "Indoor and outdoor options",
          "Smooth folding mechanism",
          "Custom panel arrangements",
        ],
        idealFor: ["Servery windows", "Room dividers", "Patio openings", "Entertainment areas"],
      },
      {
        slug: "sliding-shutters",
        name: "Sliding Shutters",
        description: "Space-saving and stylish, sliding shutters glide smoothly on a track system. They're perfect where swing-out shutters aren't practical.",
        features: [
          "Space-efficient design",
          "Smooth sliding operation",
          "Bypass or single slide options",
          "Ideal for tight spaces",
          "Modern aesthetic",
          "Easy access to windows",
        ],
        idealFor: ["Sliding doors", "Limited space areas", "Modern homes", "Wardrobes"],
      },
      {
        slug: "specialty-shape-shutters",
        name: "Specialty Shape Shutters",
        description: "For unique and irregular windows, our specialty shape shutters are custom-made to fit arches, circles, triangles, and other non-standard shapes perfectly.",
        features: [
          "Custom-made for any shape",
          "Arches and circles",
          "Triangular windows",
          "Raked and angled designs",
          "Perfect fit guaranteed",
          "Maintains consistent aesthetic",
        ],
        idealFor: ["Arched windows", "Feature windows", "Heritage homes", "Custom architecture"],
      },
    ],
  },
  {
    name: "Awnings",
    slug: "awnings",
    tagline: "Outdoor Living, Refined",
    description: "Extend your living space with our premium awning solutions. Designed for Australian conditions, our awnings provide stylish protection from sun and weather while enhancing your outdoor entertaining areas.",
    image: awningsImage,
    benefits: [
      "UV protection",
      "Energy efficiency",
      "Weather resistance",
      "Motorised options",
      "Custom sizing",
    ],
    idealFor: ["Patios", "Balconies", "Alfresco areas", "Commercial spaces"],
    subProducts: [
      {
        slug: "folding-arm-awnings",
        name: "Folding Arm Awnings",
        description: "Premium folding arm awnings extend to provide shade and retract completely when not needed. Perfect for patios and outdoor entertaining areas.",
        features: [
          "Extends up to 4 metres",
          "Self-supporting - no posts needed",
          "Manual or motorised operation",
          "Wide range of fabrics",
          "Wind sensors available",
          "Compact when retracted",
        ],
        idealFor: ["Patios", "Decks", "Outdoor dining", "Balconies"],
      },
      {
        slug: "straight-drop-awnings",
        name: "Straight Drop Awnings",
        description: "Versatile straight drop awnings roll down vertically to block sun, wind, and rain. They're perfect for enclosing outdoor spaces.",
        features: [
          "Vertical drop operation",
          "Sun and wind protection",
          "Privacy screening",
          "Various fabric options",
          "Manual or motorised",
          "Bottom rail for stability",
        ],
        idealFor: ["Verandahs", "Balconies", "Pergolas", "Outdoor rooms"],
      },
      {
        slug: "pivot-arm-awnings",
        name: "Pivot Arm Awnings",
        description: "Pivot arm awnings project out from windows and can be adjusted to various angles. They're ideal for window shading and maintaining views.",
        features: [
          "Adjustable projection angle",
          "Maintains views when tilted",
          "Ventilation-friendly",
          "Classic Australian design",
          "Wire-guided operation",
          "Various fabric choices",
        ],
        idealFor: ["Windows", "Shopfronts", "Heritage buildings", "Traditional homes"],
      },
      {
        slug: "motorised-awnings",
        name: "Motorised Awnings",
        description: "Experience effortless control with our motorised awning systems. Integrate with smart home systems for automated shade control.",
        features: [
          "One-touch operation",
          "Remote control included",
          "Smart home integration",
          "Weather sensors",
          "Timer functions",
          "Quiet operation",
        ],
        idealFor: ["Large installations", "Smart homes", "Commercial spaces", "Hard-to-reach areas"],
      },
      {
        slug: "outdoor-blinds",
        name: "Outdoor Blinds",
        description: "Transform your outdoor space into an all-weather room with our outdoor blinds. They provide protection from sun, wind, and rain.",
        features: [
          "All-weather protection",
          "Clear PVC options available",
          "Channel-guided system",
          "Zip-track technology",
          "UV resistant fabrics",
          "Lockable for security",
        ],
        idealFor: ["Pergolas", "Alfresco areas", "Restaurants", "Poolside"],
      },
      {
        slug: "cafe-blinds",
        name: "Café Blinds",
        description: "Classic café blinds offer clear or tinted PVC options to enclose outdoor areas while maintaining visibility. Perfect for year-round outdoor entertaining.",
        features: [
          "Clear visibility",
          "Weather protection",
          "Tinted options available",
          "Easy to clean",
          "Various opening styles",
          "Commercial grade",
        ],
        idealFor: ["Cafés", "Restaurants", "Home entertaining", "Commercial venues"],
      },
    ],
  },
];

export const getProductBySlug = (categorySlug: string): ProductCategory | undefined => {
  return productCategories.find(cat => cat.slug === categorySlug);
};

export const getSubProductBySlug = (categorySlug: string, subProductSlug: string): SubProduct | undefined => {
  const category = getProductBySlug(categorySlug);
  if (!category) return undefined;
  return category.subProducts.find(sp => sp.slug === subProductSlug);
};
