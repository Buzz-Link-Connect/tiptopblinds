export interface Suburb {
  slug: string;
  name: string;
  region: string;
  postcode: string;
  description: string;
}

export interface ServiceRegion {
  name: string;
  slug: string;
  suburbs: Suburb[];
}

// Clayton VIC and surrounding suburbs within ~15km radius
export const serviceRegions: ServiceRegion[] = [
  {
    name: "Clayton & Surrounds",
    slug: "clayton-surrounds",
    suburbs: [
      { slug: "clayton", name: "Clayton", region: "Clayton & Surrounds", postcode: "3168", description: "Premium window furnishings for Clayton homes. Visit our showroom or book a free in-home consultation for blinds, curtains, shutters and awnings." },
      { slug: "clayton-south", name: "Clayton South", region: "Clayton & Surrounds", postcode: "3169", description: "Quality window coverings for Clayton South residences. Expert measure and quote service for all window treatment needs." },
      { slug: "oakleigh", name: "Oakleigh", region: "Clayton & Surrounds", postcode: "3166", description: "Serving Oakleigh's mix of heritage and modern homes with custom blinds, curtains, and shutters. Professional installation service." },
      { slug: "oakleigh-south", name: "Oakleigh South", region: "Clayton & Surrounds", postcode: "3167", description: "Premium window furnishings for Oakleigh South families. Quality craftsmanship and expert fitting." },
      { slug: "huntingdale", name: "Huntingdale", region: "Clayton & Surrounds", postcode: "3166", description: "Custom window treatments for Huntingdale homes. Free measure and quote with no obligation." },
      { slug: "springvale", name: "Springvale", region: "Clayton & Surrounds", postcode: "3171", description: "Quality blinds and curtains for Springvale residences. Local experts providing personalised service." },
      { slug: "springvale-south", name: "Springvale South", region: "Clayton & Surrounds", postcode: "3172", description: "Premium window furnishings for Springvale South homes with professional installation." },
      { slug: "mulgrave", name: "Mulgrave", region: "Clayton & Surrounds", postcode: "3170", description: "Serving Mulgrave's family homes with custom blinds, shutters, and curtains. Expert consultation available." },
    ],
  },
  {
    name: "Glen Waverley & Surrounds",
    slug: "glen-waverley-surrounds",
    suburbs: [
      { slug: "glen-waverley", name: "Glen Waverley", region: "Glen Waverley & Surrounds", postcode: "3150", description: "Luxury window furnishings for Glen Waverley's prestigious homes. Custom solutions from our Clayton showroom." },
      { slug: "mount-waverley", name: "Mount Waverley", region: "Glen Waverley & Surrounds", postcode: "3149", description: "Premium blinds and curtains for Mount Waverley residences. Expert in-home consultation service." },
      { slug: "wheelers-hill", name: "Wheelers Hill", region: "Glen Waverley & Surrounds", postcode: "3150", description: "Quality window treatments for Wheelers Hill homes. Professional measure, quote and installation." },
      { slug: "notting-hill", name: "Notting Hill", region: "Glen Waverley & Surrounds", postcode: "3168", description: "Custom window furnishings for Notting Hill properties. Local expertise from our nearby Clayton showroom." },
      { slug: "syndal", name: "Syndal", region: "Glen Waverley & Surrounds", postcode: "3149", description: "Premium window coverings for Syndal homes. Quality craftsmanship and professional service." },
    ],
  },
  {
    name: "Chadstone & Surrounds",
    slug: "chadstone-surrounds",
    suburbs: [
      { slug: "chadstone", name: "Chadstone", region: "Chadstone & Surrounds", postcode: "3148", description: "Quality window furnishings for Chadstone homes. Expert consultation and installation services." },
      { slug: "ashwood", name: "Ashwood", region: "Chadstone & Surrounds", postcode: "3147", description: "Premium blinds and curtains for Ashwood residences. Free in-home measure and quote." },
      { slug: "burwood", name: "Burwood", region: "Chadstone & Surrounds", postcode: "3125", description: "Custom window treatments for Burwood's established homes. Professional service from Clayton." },
      { slug: "burwood-east", name: "Burwood East", region: "Chadstone & Surrounds", postcode: "3151", description: "Quality window coverings for Burwood East families. Expert advice and installation." },
      { slug: "ashburton", name: "Ashburton", region: "Chadstone & Surrounds", postcode: "3147", description: "Premium window furnishings for Ashburton's character homes. Tailored solutions available." },
    ],
  },
  {
    name: "Dandenong & Surrounds",
    slug: "dandenong-surrounds",
    suburbs: [
      { slug: "dandenong", name: "Dandenong", region: "Dandenong & Surrounds", postcode: "3175", description: "Quality window furnishings for Dandenong homes and businesses. Professional service from our Clayton showroom." },
      { slug: "dandenong-north", name: "Dandenong North", region: "Dandenong & Surrounds", postcode: "3175", description: "Premium blinds and curtains for Dandenong North residences. Expert consultation available." },
      { slug: "noble-park", name: "Noble Park", region: "Dandenong & Surrounds", postcode: "3174", description: "Custom window treatments for Noble Park homes. Free measure and quote service." },
      { slug: "noble-park-north", name: "Noble Park North", region: "Dandenong & Surrounds", postcode: "3174", description: "Quality window coverings for Noble Park North families. Professional installation." },
      { slug: "keysborough", name: "Keysborough", region: "Dandenong & Surrounds", postcode: "3173", description: "Premium window furnishings for Keysborough's modern homes. Expert service from Clayton." },
    ],
  },
  {
    name: "Moorabbin & Surrounds",
    slug: "moorabbin-surrounds",
    suburbs: [
      { slug: "moorabbin", name: "Moorabbin", region: "Moorabbin & Surrounds", postcode: "3189", description: "Quality window furnishings for Moorabbin homes. Custom solutions with professional installation." },
      { slug: "bentleigh", name: "Bentleigh", region: "Moorabbin & Surrounds", postcode: "3204", description: "Premium blinds and curtains for Bentleigh's family homes. Expert in-home consultation." },
      { slug: "bentleigh-east", name: "Bentleigh East", region: "Moorabbin & Surrounds", postcode: "3165", description: "Custom window treatments for Bentleigh East residences. Free measure and quote." },
      { slug: "ormond", name: "Ormond", region: "Moorabbin & Surrounds", postcode: "3204", description: "Quality window coverings for Ormond's character homes. Professional service available." },
      { slug: "mckinnon", name: "McKinnon", region: "Moorabbin & Surrounds", postcode: "3204", description: "Premium window furnishings for McKinnon homes. Expert advice and fitting." },
      { slug: "highett", name: "Highett", region: "Moorabbin & Surrounds", postcode: "3190", description: "Custom blinds and curtains for Highett residences. Quality craftsmanship guaranteed." },
    ],
  },
  {
    name: "Cheltenham & Surrounds",
    slug: "cheltenham-surrounds",
    suburbs: [
      { slug: "cheltenham", name: "Cheltenham", region: "Cheltenham & Surrounds", postcode: "3192", description: "Quality window furnishings for Cheltenham homes. Professional service from Clayton." },
      { slug: "mentone", name: "Mentone", region: "Cheltenham & Surrounds", postcode: "3194", description: "Premium blinds and curtains for Mentone's bayside homes. Expert consultation available." },
      { slug: "parkdale", name: "Parkdale", region: "Cheltenham & Surrounds", postcode: "3195", description: "Custom window treatments for Parkdale residences. Free in-home measure and quote." },
      { slug: "mordialloc", name: "Mordialloc", region: "Cheltenham & Surrounds", postcode: "3195", description: "Quality window coverings for Mordialloc's coastal homes. UV and salt-resistant options." },
    ],
  },
  {
    name: "Inner East",
    slug: "inner-east",
    suburbs: [
      { slug: "balwyn", name: "Balwyn", region: "Inner East", postcode: "3103", description: "Custom blinds, curtains and shutters for Balwyn's family homes and period houses. Made in our Clayton factory and fitted by our own team." },
      { slug: "camberwell", name: "Camberwell", region: "Inner East", postcode: "3124", description: "Tailored window furnishings for Camberwell's Edwardian and interwar homes. Sheers, blockout blinds and shutters made to fit tall, classic windows." },
      { slug: "hawthorn", name: "Hawthorn", region: "Inner East", postcode: "3122", description: "Blinds, curtains and shutters for Hawthorn's Victorian terraces, villas and new apartments. Free measure and quote at your home." },
      { slug: "kew", name: "Kew", region: "Inner East", postcode: "3101", description: "Premium window furnishings for Kew's grand homes and modern builds. Motorised sheers, roller blinds and shutters, made to measure in Clayton." },
      { slug: "malvern", name: "Malvern", region: "Inner East", postcode: "3144", description: "Made-to-measure curtains, blinds and shutters for Malvern's heritage homes. Designed to suit high ceilings and bay windows." },
      { slug: "toorak", name: "Toorak", region: "Inner East", postcode: "3142", description: "Architectural window furnishings for Toorak residences. Ceiling-mounted sheers, motorised blinds and custom shutters with a clean finish." },
      { slug: "caulfield", name: "Caulfield", region: "Inner East", postcode: "3162", description: "Custom blinds and curtains for Caulfield homes, from Californian bungalows to new townhouses. Visit our nearby Clayton showroom." },
    ],
  },
  {
    name: "Bayside & Peninsula",
    slug: "bayside-peninsula",
    suburbs: [
      { slug: "brighton", name: "Brighton", region: "Bayside & Peninsula", postcode: "3186", description: "Window furnishings for Brighton's bayside homes. Sheer curtains, blockout blinds and outdoor awnings that handle sea breezes and strong sun." },
      { slug: "hampton", name: "Hampton", region: "Bayside & Peninsula", postcode: "3188", description: "Blinds, curtains and shutters for Hampton's coastal homes. Light, airy sheers and UV-blocking roller blinds, made to measure." },
      { slug: "sandringham", name: "Sandringham", region: "Bayside & Peninsula", postcode: "3191", description: "Custom window furnishings for Sandringham homes near the bay. Durable fabrics and outdoor blinds made for coastal living." },
      { slug: "beaumaris", name: "Beaumaris", region: "Bayside & Peninsula", postcode: "3193", description: "Blinds, curtains and awnings for Beaumaris' mid-century and modern homes. Big-window solutions from our Clayton factory." },
      { slug: "mount-eliza", name: "Mount Eliza", region: "Bayside & Peninsula", postcode: "3930", description: "Premium blinds, curtains, shutters and awnings for Mount Eliza homes. Free measure and quote on the Mornington Peninsula." },
    ],
  },
];

export const getAllSuburbs = (): Suburb[] => {
  return serviceRegions.flatMap(region => region.suburbs);
};

export const getSuburbBySlug = (slug: string): Suburb | undefined => {
  return getAllSuburbs().find(suburb => suburb.slug === slug);
};

export const getRegionBySlug = (slug: string): ServiceRegion | undefined => {
  return serviceRegions.find(region => region.slug === slug);
};
