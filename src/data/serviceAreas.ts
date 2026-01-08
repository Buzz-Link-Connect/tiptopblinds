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

export const serviceRegions: ServiceRegion[] = [
  {
    name: "Sydney Metro",
    slug: "sydney-metro",
    suburbs: [
      { slug: "sydney-cbd", name: "Sydney CBD", region: "Sydney Metro", postcode: "2000", description: "Premium window furnishings for Sydney CBD residences and commercial spaces. Expert installation in high-rise apartments and heritage buildings." },
      { slug: "north-sydney", name: "North Sydney", region: "Sydney Metro", postcode: "2060", description: "Serving North Sydney's apartments and homes with custom blinds, curtains, and shutters. Professional measure and quote service." },
      { slug: "parramatta", name: "Parramatta", region: "Sydney Metro", postcode: "2150", description: "Quality window coverings for Parramatta homes and businesses. Local experts providing personalised service." },
      { slug: "bondi", name: "Bondi", region: "Sydney Metro", postcode: "2026", description: "Coastal-appropriate window treatments for Bondi's beachside properties. UV-resistant and moisture-proof options." },
      { slug: "manly", name: "Manly", region: "Sydney Metro", postcode: "2095", description: "Premium window furnishings for Manly's homes, designed to complement coastal living." },
      { slug: "chatswood", name: "Chatswood", region: "Sydney Metro", postcode: "2067", description: "Expert window covering solutions for Chatswood residences and commercial properties." },
    ],
  },
  {
    name: "Melbourne Metro",
    slug: "melbourne-metro",
    suburbs: [
      { slug: "melbourne-cbd", name: "Melbourne CBD", region: "Melbourne Metro", postcode: "3000", description: "Premium window treatments for Melbourne's CBD apartments and offices. Expert high-rise installation services." },
      { slug: "south-yarra", name: "South Yarra", region: "Melbourne Metro", postcode: "3141", description: "Luxury blinds and curtains for South Yarra's prestigious properties. Bespoke solutions for discerning clients." },
      { slug: "st-kilda", name: "St Kilda", region: "Melbourne Metro", postcode: "3182", description: "Stylish window coverings for St Kilda homes and apartments. Coastal and urban design options." },
      { slug: "brighton", name: "Brighton", region: "Melbourne Metro", postcode: "3186", description: "Premium window furnishings for Brighton's bayside homes. Quality craftsmanship and elegant designs." },
      { slug: "richmond", name: "Richmond", region: "Melbourne Metro", postcode: "3121", description: "Modern window solutions for Richmond's diverse mix of heritage and contemporary homes." },
      { slug: "toorak", name: "Toorak", region: "Melbourne Metro", postcode: "3142", description: "Luxury window treatments befitting Toorak's finest residences. Premium materials and expert installation." },
    ],
  },
  {
    name: "Brisbane Metro",
    slug: "brisbane-metro",
    suburbs: [
      { slug: "brisbane-cbd", name: "Brisbane CBD", region: "Brisbane Metro", postcode: "4000", description: "Quality window coverings for Brisbane CBD apartments and commercial spaces. Climate-appropriate solutions." },
      { slug: "fortitude-valley", name: "Fortitude Valley", region: "Brisbane Metro", postcode: "4006", description: "Trendy window treatments for Fortitude Valley's apartments and converted warehouses." },
      { slug: "south-brisbane", name: "South Brisbane", region: "Brisbane Metro", postcode: "4101", description: "Modern blinds and curtains for South Brisbane's riverside homes and apartments." },
      { slug: "paddington", name: "Paddington", region: "Brisbane Metro", postcode: "4064", description: "Heritage-appropriate window solutions for Paddington's charming Queenslander homes." },
      { slug: "new-farm", name: "New Farm", region: "Brisbane Metro", postcode: "4005", description: "Premium window furnishings for New Farm's mix of heritage and modern properties." },
      { slug: "bulimba", name: "Bulimba", region: "Brisbane Metro", postcode: "4171", description: "Quality window coverings for Bulimba families. Child-safe and stylish options." },
    ],
  },
  {
    name: "Perth Metro",
    slug: "perth-metro",
    suburbs: [
      { slug: "perth-cbd", name: "Perth CBD", region: "Perth Metro", postcode: "6000", description: "Premium window treatments for Perth CBD apartments and offices. Heat-reducing solutions for WA climate." },
      { slug: "subiaco", name: "Subiaco", region: "Perth Metro", postcode: "6008", description: "Quality blinds and curtains for Subiaco's character homes and modern apartments." },
      { slug: "fremantle", name: "Fremantle", region: "Perth Metro", postcode: "6160", description: "Coastal-appropriate window coverings for Fremantle's heritage and beachside properties." },
      { slug: "cottesloe", name: "Cottesloe", region: "Perth Metro", postcode: "6011", description: "Luxury window furnishings for Cottesloe's beachfront homes. UV and salt-resistant options." },
      { slug: "claremont", name: "Claremont", region: "Perth Metro", postcode: "6010", description: "Premium window solutions for Claremont's prestigious residences." },
      { slug: "nedlands", name: "Nedlands", region: "Perth Metro", postcode: "6009", description: "Quality window treatments for Nedlands homes near UWA. Academic and family-friendly options." },
    ],
  },
  {
    name: "Adelaide Metro",
    slug: "adelaide-metro",
    suburbs: [
      { slug: "adelaide-cbd", name: "Adelaide CBD", region: "Adelaide Metro", postcode: "5000", description: "Premium window coverings for Adelaide CBD residences and offices. Heritage-sensitive solutions." },
      { slug: "north-adelaide", name: "North Adelaide", region: "Adelaide Metro", postcode: "5006", description: "Elegant window treatments for North Adelaide's historic homes and modern apartments." },
      { slug: "glenelg", name: "Glenelg", region: "Adelaide Metro", postcode: "5045", description: "Coastal-appropriate blinds and shutters for Glenelg's beachside properties." },
      { slug: "unley", name: "Unley", region: "Adelaide Metro", postcode: "5061", description: "Quality window furnishings for Unley's family homes and character properties." },
      { slug: "burnside", name: "Burnside", region: "Adelaide Metro", postcode: "5066", description: "Premium window solutions for Burnside's established homes and gardens." },
      { slug: "norwood", name: "Norwood", region: "Adelaide Metro", postcode: "5067", description: "Stylish window coverings for Norwood's trendy cafés and residences." },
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
