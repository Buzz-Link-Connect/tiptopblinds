/**
 * Maps product slugs to premium images for use on suburb+product pages.
 * Uses the same photography from the main editorial product pages.
 */

// Roller blinds
import blockoutRollerBlinds from "@/assets/roller-blinds/blockout-roller-blinds-new.jpg";
import sunscreenRollerBlinds from "@/assets/roller-blinds/sunscreen-roller-blinds-new.jpg";
import motorisedRollerBlinds from "@/assets/roller-blinds/motorised-roller-blinds.jpg";
import doubleRollerBlinds from "@/assets/roller-blinds/double-roller-blinds-new.jpg";
import lightFilteringRollerBlinds from "@/assets/roller-blinds/light-filtering-roller-blinds.jpg";
import showroomRollerBlinds from "@/assets/roller-blinds/showroom-roller-blinds.jpg";
import heroBannerRoller from "@/assets/roller-blinds/hero-banner-new.jpg";
import heroMobileRoller from "@/assets/roller-blinds/hero-mobile.jpg";
import duoComboSheers from "@/assets/roller-blinds/duo-combo-sheers.jpg";
import blockoutBerwick from "@/assets/roller-blinds/blockout-roller-blinds-berwick.jpg";

// Sheer curtains
import heroBannerSheers from "@/assets/sheer-curtains/hero-banner.jpg";
import sfoldErcildoune from "@/assets/sheer-curtains/sfold-ercildoune.jpg";
import linenAlbertPark from "@/assets/sheer-curtains/linen-albert-park.jpg";
import linenBlend1 from "@/assets/sheer-curtains/linen-blend-1.jpg";
import headingSfold from "@/assets/sheer-curtains/heading-sfold.jpg";
import doubleCurtains1 from "@/assets/sheer-curtains/double-curtains-1.jpg";
import blockoutCurtains1 from "@/assets/sheer-curtains/blockout-curtains-1.jpg";
import bayWindow1 from "@/assets/sheer-curtains/bay-window-1.jpg";
import recessedPelmet1 from "@/assets/sheer-curtains/recessed-pelmet-1.jpg";
import voidCurtains1 from "@/assets/sheer-curtains/void-curtains-1.jpg";

// Shutters
import shuttersHero from "@/assets/shutters/hero-banner.jpg";
import shuttersBathroom from "@/assets/shutters/bathroom-1.jpg";
import shuttersColour from "@/assets/shutters/colour-options-1.jpg";

// Products category images
import productsRollerBlinds from "@/assets/products/roller-blinds.jpg";
import productsCurtains from "@/assets/products/curtains-new.jpg";
import productsShutters from "@/assets/products/shutters-new.jpg";
import productsAwnings from "@/assets/products/awnings-new.jpg";
import productsOutdoor from "@/assets/products/outdoor-new.jpg";
import productsMotorisation from "@/assets/products/motorisation-new.jpg";
import productsVenetian from "@/assets/products/venetian-blinds.jpg";
import productsRoman from "@/assets/products/roman-blinds.jpg";
import productsPlantation from "@/assets/products/plantation-shutters.jpg";
import productsFoldingArm from "@/assets/products/folding-arm-awning.jpg";

// Venetian blinds
import venetianWindowCovers from "@/assets/venetian-blinds/venetian-blinds-window-covers.jpg";
import venetianQualityProducts from "@/assets/venetian-blinds/venetian-blinds-quality-products.jpg";
import venetianQualityBlinds from "@/assets/venetian-blinds/venetian-blinds-quality-blinds.jpg";

// Roman blinds
import romanWilliamstown1 from "@/assets/roman-blinds/roman-blinds-williamstown-1.jpg";
import romanWellington from "@/assets/roman-blinds/roman-blinds-wellington.jpg";
import romanWilliamstown2 from "@/assets/roman-blinds/roman-blinds-williamstown-2.jpg";

// Other assets
import showroomHero from "@/assets/showroom-hero.jpg";
import blindsLiving from "@/assets/blinds-living.jpg";
import curtainsDining from "@/assets/curtains-dining.jpg";
import shuttersBedroom from "@/assets/shutters-bedroom.jpg";
import awningsOutdoor from "@/assets/awnings-outdoor.jpg";

export interface ProductImageSet {
  hero: string;
  heroMobile?: string;
  section1: string;
  section2: string;
  section3?: string;
  showroom: string;
  caption1: string;
  caption2: string;
}

const productImageMap: Record<string, ProductImageSet> = {
  "roller-blinds": {
    hero: heroBannerRoller,
    heroMobile: heroMobileRoller,
    section1: blockoutRollerBlinds,
    section2: sunscreenRollerBlinds,
    section3: doubleRollerBlinds,
    showroom: showroomRollerBlinds,
    caption1: "Blockout Roller Blinds • Melbourne Home",
    caption2: "Sunscreen Roller Blinds • Melbourne Project",
  },
  "venetian-blinds": {
    hero: productsVenetian,
    section1: venetianWindowCovers,
    section2: venetianQualityProducts,
    section3: venetianQualityBlinds,
    showroom: showroomHero,
    caption1: "Venetian Blinds • Melbourne Home",
    caption2: "Timber Venetian Blinds • Living Area",
  },
  "vertical-blinds": {
    hero: blindsLiving,
    section1: blindsLiving,
    section2: productsRollerBlinds,
    showroom: showroomHero,
    caption1: "Vertical Blinds • Melbourne Home",
    caption2: "Vertical Blinds • Sliding Door Installation",
  },
  "roman-blinds": {
    hero: romanWilliamstown1,
    section1: romanWilliamstown1,
    section2: romanWellington,
    section3: romanWilliamstown2,
    showroom: showroomHero,
    caption1: "Roman Blinds • Williamstown Residence",
    caption2: "Roman Blinds • Wellington Project",
  },
  "honeycomb-blinds": {
    hero: blindsLiving,
    section1: blindsLiving,
    section2: lightFilteringRollerBlinds,
    showroom: showroomHero,
    caption1: "Honeycomb Blinds • Melbourne Home",
    caption2: "Cellular Blinds • Energy Efficient",
  },
  "panel-glide-blinds": {
    hero: blindsLiving,
    section1: blindsLiving,
    section2: productsRollerBlinds,
    showroom: showroomHero,
    caption1: "Panel Glide Blinds • Melbourne Home",
    caption2: "Panel Glide Blinds • Modern Living",
  },
  "sheer-curtains": {
    hero: heroBannerSheers,
    section1: sfoldErcildoune,
    section2: linenAlbertPark,
    section3: doubleCurtains1,
    showroom: showroomHero,
    caption1: "S-Fold Sheer Curtains • Ercildoune Project",
    caption2: "Linen Sheers • Albert Park Home",
  },
  "blockout-curtains": {
    hero: blockoutCurtains1,
    section1: blockoutCurtains1,
    section2: doubleCurtains1,
    showroom: showroomHero,
    caption1: "Blockout Curtains • Melbourne Project",
    caption2: "Double Curtains • Blockout Layer",
  },
  "s-fold-curtains": {
    hero: headingSfold,
    section1: sfoldErcildoune,
    section2: recessedPelmet1,
    showroom: showroomHero,
    caption1: "S-Fold Curtains • Modern Heading Style",
    caption2: "S-Fold Sheers with Recessed Pelmet",
  },
  "pinch-pleat-curtains": {
    hero: curtainsDining,
    section1: curtainsDining,
    section2: voidCurtains1,
    showroom: showroomHero,
    caption1: "Pinch Pleat Curtains • Melbourne Home",
    caption2: "Custom Pinch Pleat Curtains • Formal Living",
  },
  "eyelet-curtains": {
    hero: curtainsDining,
    section1: curtainsDining,
    section2: doubleCurtains1,
    showroom: showroomHero,
    caption1: "Eyelet Curtains • Melbourne Home",
    caption2: "Eyelet Heading Style • Modern Look",
  },
  "motorised-curtains": {
    hero: heroBannerSheers,
    section1: sfoldErcildoune,
    section2: voidCurtains1,
    showroom: showroomHero,
    caption1: "Motorised Curtains • Smart Home",
    caption2: "Automated S-Fold Curtains • Melbourne",
  },
  "basswood-shutters": {
    hero: shuttersHero,
    section1: shuttersHero,
    section2: shuttersColour,
    section3: shuttersBathroom,
    showroom: showroomHero,
    caption1: "Basswood Plantation Shutters • Melbourne",
    caption2: "Custom Colour Options • Shutters",
  },
  "pvc-shutters": {
    hero: shuttersBathroom,
    section1: shuttersBathroom,
    section2: shuttersHero,
    showroom: showroomHero,
    caption1: "PVC Shutters • Bathroom Installation",
    caption2: "Waterproof Shutters • Wet Area",
  },
  "aluminium-shutters": {
    hero: shuttersBedroom,
    section1: shuttersHero,
    section2: shuttersBedroom,
    showroom: showroomHero,
    caption1: "Aluminium Shutters • Outdoor Area",
    caption2: "Weather-Resistant Shutters • Melbourne",
  },
  "bifold-shutters": {
    hero: shuttersHero,
    section1: shuttersHero,
    section2: shuttersBathroom,
    showroom: showroomHero,
    caption1: "Bi-Fold Shutters • Kitchen Servery",
    caption2: "Bi-Fold Shutters • Indoor-Outdoor Flow",
  },
  "sliding-shutters": {
    hero: shuttersHero,
    section1: shuttersHero,
    section2: shuttersBedroom,
    showroom: showroomHero,
    caption1: "Sliding Shutters • Modern Home",
    caption2: "Sliding Shutter Track • Space Saving",
  },
  "specialty-shape-shutters": {
    hero: shuttersHero,
    section1: shuttersHero,
    section2: shuttersColour,
    showroom: showroomHero,
    caption1: "Specialty Shape Shutters • Arched Window",
    caption2: "Custom Shaped Shutters • Heritage Home",
  },
  "folding-arm-awnings": {
    hero: productsFoldingArm,
    section1: productsFoldingArm,
    section2: awningsOutdoor,
    showroom: showroomHero,
    caption1: "Folding Arm Awning • Outdoor Entertaining",
    caption2: "Retractable Awning • Melbourne Patio",
  },
  "straight-drop-awnings": {
    hero: awningsOutdoor,
    section1: awningsOutdoor,
    section2: productsFoldingArm,
    showroom: showroomHero,
    caption1: "Straight Drop Awning • Verandah",
    caption2: "Drop Awning • Weather Protection",
  },
  "pivot-arm-awnings": {
    hero: awningsOutdoor,
    section1: awningsOutdoor,
    section2: productsFoldingArm,
    showroom: showroomHero,
    caption1: "Pivot Arm Awning • Window Shading",
    caption2: "Classic Awning • Heritage Home",
  },
  "motorised-awnings": {
    hero: awningsOutdoor,
    section1: awningsOutdoor,
    section2: productsFoldingArm,
    showroom: showroomHero,
    caption1: "Motorised Awning • Smart Outdoor Living",
    caption2: "Automated Awning • Melbourne Home",
  },
  "outdoor-blinds": {
    hero: awningsOutdoor,
    section1: awningsOutdoor,
    section2: productsOutdoor,
    showroom: showroomHero,
    caption1: "Outdoor Blinds • Alfresco Area",
    caption2: "Zip Track Outdoor Blinds • Melbourne",
  },
  "cafe-blinds": {
    hero: awningsOutdoor,
    section1: awningsOutdoor,
    section2: productsOutdoor,
    showroom: showroomHero,
    caption1: "Café Blinds • Outdoor Entertaining",
    caption2: "Clear PVC Café Blinds • Melbourne",
  },
};

export const getProductImages = (productSlug: string): ProductImageSet => {
  return productImageMap[productSlug] || {
    hero: blindsLiving,
    section1: blindsLiving,
    section2: showroomHero,
    showroom: showroomHero,
    caption1: "Window Furnishings • Melbourne Home",
    caption2: "Premium Installation • Melbourne",
  };
};
