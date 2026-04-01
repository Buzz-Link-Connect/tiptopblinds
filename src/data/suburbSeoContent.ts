/**
 * Suburb-specific SEO content for product-suburb landing pages.
 * Each suburb has unique local context, neighbourhood descriptors, and product-specific intros
 * to ensure Google sees differentiated content across pages.
 */

export interface SuburbSeoProfile {
  slug: string;
  name: string;
  localContext: string; // Unique paragraph about the suburb
  homeStyles: string; // Types of homes common in the area
  nearbyLandmark: string; // A well-known local landmark
  distanceFromShowroom: string; // e.g. "just 2km"
  climateNote: string; // Local climate/aspect consideration
  popularProducts: string[]; // Top product slugs for this area
  uniqueSellingPoint: string; // What makes our service special here
}

// Product-specific intro templates keyed by product slug
// These use {suburb}, {homeStyles}, {landmark}, {distance}, {climate} placeholders
export interface ProductSeoTemplate {
  slug: string;
  introTemplate: string;
  localBenefitTemplate: string;
  whyPopularTemplate: string;
}

export const suburbSeoProfiles: SuburbSeoProfile[] = [
  {
    slug: "clayton",
    name: "Clayton",
    localContext: "As the home of our showroom on Buckland Street, Clayton is where Tip Top Blinds was founded. This thriving suburb blends residential charm with the energy of Monash University and the Monash Medical Centre. From weatherboard cottages to contemporary townhouses along Centre Road, Clayton homeowners value practical yet stylish window furnishings that suit the suburb's evolving streetscape.",
    homeStyles: "a mix of post-war weatherboards, modern townhouses, and contemporary apartment developments",
    nearbyLandmark: "Monash University Clayton Campus",
    distanceFromShowroom: "right at our doorstep",
    climateNote: "Clayton's tree-lined streets provide moderate shade, but north-facing living areas can still get significant sun exposure in summer",
    popularProducts: ["roller-blinds", "sheer-curtains", "basswood-shutters"],
    uniqueSellingPoint: "Visit our Buckland Street showroom to see and feel every product before you buy — no other suburb has this advantage."
  },
  {
    slug: "clayton-south",
    name: "Clayton South",
    localContext: "Nestled between Spring Road and the Dingley Bypass, Clayton South is a family-friendly pocket known for its quiet residential streets and proximity to Namatjira Park. Many homes here were built in the 1960s–80s and are now being renovated, creating the perfect opportunity to update window furnishings that complement both original character and modern extensions.",
    homeStyles: "established brick veneer homes, renovated period houses, and new dual-occupancy builds",
    nearbyLandmark: "Namatjira Park and Spring Valley Golf Club",
    distanceFromShowroom: "just 3km",
    climateNote: "The open, flat terrain of Clayton South means homes can experience strong westerly afternoon sun, making UV-blocking solutions especially valuable",
    popularProducts: ["roller-blinds", "blockout-curtains", "outdoor-blinds"],
    uniqueSellingPoint: "We're practically neighbours — our installation team can be at your Clayton South home within minutes of our showroom."
  },
  {
    slug: "oakleigh",
    name: "Oakleigh",
    localContext: "Famous for its vibrant Eaton Mall and Greek dining precinct, Oakleigh is one of Melbourne's most sought-after inner-south-east suburbs. Its tree-lined avenues feature a beautiful mix of California bungalows, art deco gems, and sleek new builds. Oakleigh homeowners take pride in their properties, and our custom window furnishings are designed to honour that — whether it's heritage-sympathetic shutters or contemporary motorised blinds.",
    homeStyles: "heritage California bungalows, art deco residences, and modern architectural homes",
    nearbyLandmark: "Oakleigh Central and the iconic Eaton Mall",
    distanceFromShowroom: "approximately 3km",
    climateNote: "Many Oakleigh homes feature large period windows and high ceilings that benefit from layered window treatments for both insulation and style",
    popularProducts: ["basswood-shutters", "sheer-curtains", "s-fold-curtains"],
    uniqueSellingPoint: "We understand heritage homes — our team specialises in custom solutions that respect Oakleigh's architectural character while adding modern functionality."
  },
  {
    slug: "oakleigh-south",
    name: "Oakleigh South",
    localContext: "A leafy, family-oriented suburb south of Oakleigh's buzzing centre, Oakleigh South offers a quieter pace of life with excellent access to schools and parks. Scotchmans Creek Trail runs through the area, and many homes sit on generous blocks with established gardens. Residents here appreciate quality craftsmanship and understated elegance in their home furnishings.",
    homeStyles: "spacious 1970s–80s brick homes on large blocks, alongside newer luxury townhouses",
    nearbyLandmark: "Scotchmans Creek Trail and Oakleigh Recreation Centre",
    distanceFromShowroom: "around 4km",
    climateNote: "The larger block sizes in Oakleigh South mean many homes have multiple aspects, requiring a mix of window treatments for different orientations",
    popularProducts: ["roller-blinds", "pinch-pleat-curtains", "pvc-shutters"],
    uniqueSellingPoint: "Our consultants assess every window orientation in your home, ensuring each room gets the ideal solution for light, privacy, and energy efficiency."
  },
  {
    slug: "huntingdale",
    name: "Huntingdale",
    localContext: "Positioned along the Dandenong rail corridor with excellent transport links, Huntingdale is a compact suburb experiencing significant renewal. Close to Monash University and the Huntingdale Golf Club, the area attracts young professionals and families looking for value in Melbourne's south-east. New developments sit alongside charming older homes, and our window furnishing solutions cater to both.",
    homeStyles: "renovated post-war homes, new apartment complexes, and modern infill developments",
    nearbyLandmark: "Huntingdale Golf Club and Monash University",
    distanceFromShowroom: "under 2km",
    climateNote: "Huntingdale's newer apartments often feature floor-to-ceiling glazing that demands effective glare and heat control solutions",
    popularProducts: ["roller-blinds", "panel-glide-blinds", "motorised-curtains"],
    uniqueSellingPoint: "Just a short drive from our showroom — we offer same-week consultations for Huntingdale residents whenever possible."
  },
  {
    slug: "springvale",
    name: "Springvale",
    localContext: "Springvale is one of Melbourne's most culturally vibrant suburbs, renowned for its bustling market precinct and diverse dining scene along Springvale Road. The suburb's residential streets feature well-maintained family homes, many with the generous windows typical of 1960s–70s construction. Our window furnishings help Springvale homeowners manage light and privacy while adding a touch of contemporary style.",
    homeStyles: "classic 1960s–70s brick veneer family homes and contemporary multi-dwelling developments",
    nearbyLandmark: "Springvale Market and the Springvale Community Hub",
    distanceFromShowroom: "approximately 4km",
    climateNote: "Many Springvale homes have wide west-facing windows along their living areas, making afternoon heat management a key concern",
    popularProducts: ["roller-blinds", "venetian-blinds", "blockout-curtains"],
    uniqueSellingPoint: "We serve Springvale's diverse community with multilingual support and a product range that suits every style and budget."
  },
  {
    slug: "mulgrave",
    name: "Mulgrave",
    localContext: "Bordered by the Monash Freeway and EastLink, Mulgrave is a well-established family suburb with excellent schools, parks, and proximity to Waverley Gardens shopping centre. Many homes sit on generous blocks with manicured gardens, and the suburb's quiet, leafy streets make it one of south-east Melbourne's most desirable residential pockets. Mulgrave homeowners value premium, lasting quality in every aspect of their home.",
    homeStyles: "spacious family homes from the 1980s–90s, executive residences, and modern luxury builds",
    nearbyLandmark: "Waverley Gardens Shopping Centre and Mulgrave Reserve",
    distanceFromShowroom: "about 5km",
    climateNote: "Mulgrave's many north-facing living areas and large rear windows call for solar control solutions that don't compromise on natural light",
    popularProducts: ["motorised-curtains", "basswood-shutters", "honeycomb-blinds"],
    uniqueSellingPoint: "Our premium product range matches the high standards Mulgrave homeowners expect — from luxury motorised systems to hand-crafted timber shutters."
  },
  {
    slug: "notting-hill",
    name: "Notting Hill",
    localContext: "Sitting between Monash University and the Monash Freeway, Notting Hill is a compact suburb that punches above its weight. With the Monash Technology Precinct nearby and new residential developments springing up, Notting Hill is transitioning into a modern, connected community. Homes here range from established brick residences to brand-new apartment living, all benefiting from proximity to our Clayton showroom.",
    homeStyles: "a blend of established brick homes, modern townhouses, and new apartment complexes",
    nearbyLandmark: "Monash Technology Precinct and Gardiner's Creek Reserve",
    distanceFromShowroom: "just 2km",
    climateNote: "New builds in Notting Hill often feature large glazed panels that require effective thermal management and glare reduction",
    popularProducts: ["roller-blinds", "panel-glide-blinds", "s-fold-curtains"],
    uniqueSellingPoint: "As one of our closest service areas, Notting Hill residents enjoy priority scheduling and can pop into our showroom in minutes."
  },
  {
    slug: "glen-waverley",
    name: "Glen Waverley",
    localContext: "One of Melbourne's most prestigious south-eastern suburbs, Glen Waverley is celebrated for its top-ranking schools, The Glen Shopping Centre, and the vibrant Kingsway dining strip. The suburb attracts families who demand the best, and its residential landscape features beautifully maintained homes ranging from renovated 1970s classics to architect-designed contemporary residences. Our premium window furnishings are the finishing touch these homes deserve.",
    homeStyles: "renovated family homes, architect-designed contemporary residences, and luxury townhouses",
    nearbyLandmark: "The Glen Shopping Centre and Kingsway dining precinct",
    distanceFromShowroom: "approximately 7km",
    climateNote: "Glen Waverley's hilly terrain means many homes have elevated living areas with panoramic views — window treatments should enhance, not obstruct, these vistas",
    popularProducts: ["sheer-curtains", "motorised-curtains", "basswood-shutters"],
    uniqueSellingPoint: "We're the preferred window furnishing partner for Glen Waverley's most discerning homeowners, with a portfolio of completed projects across the suburb."
  },
  {
    slug: "mount-waverley",
    name: "Mount Waverley",
    localContext: "Perched on one of Melbourne's gentle eastern ridges, Mount Waverley offers a leafy, established feel with strong community ties. The suburb's popular village strip, excellent schools, and proximity to Valley Reserve make it a perennial favourite with families. Homes here range from charming mid-century brick residences to stunning modern renovations, each with unique window furnishing needs that our team is expertly equipped to handle.",
    homeStyles: "mid-century brick homes, renovated period residences, and contemporary extensions",
    nearbyLandmark: "Mount Waverley Village and Valley Reserve",
    distanceFromShowroom: "around 6km",
    climateNote: "The elevated position of many Mount Waverley homes means they catch more breeze but also more sun exposure, requiring versatile light-control solutions",
    popularProducts: ["honeycomb-blinds", "sheer-curtains", "pinch-pleat-curtains"],
    uniqueSellingPoint: "Our consultants have extensive experience with Mount Waverley's mix of heritage and contemporary homes, ensuring every recommendation respects the home's character."
  },
  {
    slug: "springvale-south",
    name: "Springvale South",
    localContext: "A quiet residential pocket south of Springvale's bustling commercial strip, Springvale South offers affordable family living with easy access to Sandown Park and the Dandenong Valley. Many homes here date from the 1970s–80s and sit on generous blocks, providing ample scope for window furnishing upgrades that modernise interiors and improve energy efficiency.",
    homeStyles: "well-maintained 1970s–80s brick veneer family homes and newer townhouse developments",
    nearbyLandmark: "Sandown Racecourse and Tirhatuan Park",
    distanceFromShowroom: "approximately 5km",
    climateNote: "Springvale South's flat, open landscape means homes receive strong afternoon sun, particularly on west-facing elevations that benefit from UV-blocking blinds and awnings",
    popularProducts: ["roller-blinds", "blockout-curtains", "straight-drop-awnings"],
    uniqueSellingPoint: "We offer budget-friendly factory-direct pricing without compromising on quality — ideal for Springvale South families upgrading their entire home."
  },
  {
    slug: "wheelers-hill",
    name: "Wheelers Hill",
    localContext: "Perched on Melbourne's eastern ridge with sweeping views towards the Dandenong Ranges, Wheelers Hill is a prestigious family suburb with top schools and the scenic Jells Park. Properties here range from generous 1980s family homes to stunning contemporary builds, many taking advantage of the elevated terrain to maximise natural light and views.",
    homeStyles: "spacious 1980s–90s family homes, architect-designed contemporary residences, and luxury renovations",
    nearbyLandmark: "Jells Park and Brandon Park Shopping Centre",
    distanceFromShowroom: "around 8km",
    climateNote: "The elevated terrain of Wheelers Hill means many homes enjoy panoramic views — window treatments should enhance these vistas while managing glare from the northern and western aspects",
    popularProducts: ["sheer-curtains", "motorised-curtains", "basswood-shutters"],
    uniqueSellingPoint: "We specialise in solutions for homes with views — our sheer curtains and motorised blinds let Wheelers Hill residents enjoy their outlook while maintaining privacy and comfort."
  },
  {
    slug: "syndal",
    name: "Syndal",
    localContext: "A charming residential enclave between Mount Waverley and Glen Waverley, Syndal is known for its quiet tree-lined streets, excellent schools, and strong community feel. The suburb features a delightful mix of original mid-century homes and beautifully renovated properties, with many families investing in quality home improvements including premium window furnishings.",
    homeStyles: "original mid-century brick homes, contemporary renovations, and modern dual-occupancy builds",
    nearbyLandmark: "Syndal Railway Station and Syndal Park",
    distanceFromShowroom: "approximately 6km",
    climateNote: "Syndal's established tree canopy provides natural shading, but north-facing living areas and open-plan extensions still require effective light management solutions",
    popularProducts: ["roller-blinds", "sheer-curtains", "honeycomb-blinds"],
    uniqueSellingPoint: "Our team understands the unique character of Syndal's mid-century homes and can recommend solutions that honour original architecture while adding modern comfort."
  },
  {
    slug: "chadstone",
    name: "Chadstone",
    localContext: "Home to the iconic Chadstone Shopping Centre — the largest shopping complex in the Southern Hemisphere — this suburb blends retail convenience with family-friendly residential streets. Chadstone's homes reflect decades of Melbourne development, from solid 1950s brick residences to sleek new townhouses, all benefiting from proximity to excellent amenities and transport links.",
    homeStyles: "1950s–60s brick homes, renovated period residences, and contemporary townhouse complexes",
    nearbyLandmark: "Chadstone Shopping Centre and Chadstone Park",
    distanceFromShowroom: "approximately 5km",
    climateNote: "Many Chadstone homes have been extended with open-plan living areas featuring large windows that demand effective sun and heat management",
    popularProducts: ["roller-blinds", "s-fold-curtains", "pvc-shutters"],
    uniqueSellingPoint: "We're just a short drive from Chadstone — our team offers flexible appointment scheduling and can have your new window furnishings measured, made, and installed in as little as two weeks."
  },
  {
    slug: "ashwood",
    name: "Ashwood",
    localContext: "Tucked between Chadstone and Ashburton, Ashwood is a leafy suburb experiencing a wave of renewal. The former Ashwood College site has been transformed into a vibrant residential community, and throughout the suburb, original homes are being renovated or replaced with modern builds. This evolution creates perfect opportunities for fresh, contemporary window treatments.",
    homeStyles: "renovated weatherboard cottages, modern apartment developments, and new townhouses alongside original brick homes",
    nearbyLandmark: "Ashwood Reserve and the Gardiners Creek Trail",
    distanceFromShowroom: "approximately 6km",
    climateNote: "Ashwood's mix of old and new housing stock means window sizes vary dramatically — from small heritage windows to full-height glazing in new builds, each requiring tailored solutions",
    popularProducts: ["roller-blinds", "sheer-curtains", "panel-glide-blinds"],
    uniqueSellingPoint: "Whether your Ashwood home is a heritage renovation or a brand-new build, our consultants will design window treatments that perfectly suit the architecture and your lifestyle."
  },
  {
    slug: "burwood",
    name: "Burwood",
    localContext: "A well-established suburb with excellent transport links via the Alamein train line and tram routes, Burwood offers a relaxed residential feel close to Deakin University and Wattle Park. Its tree-lined streets feature graceful homes from every era, and the suburb's proximity to Box Hill and the Eastern Freeway makes it a favourite with families and professionals alike.",
    homeStyles: "interwar and post-war brick homes, California bungalows, and contemporary multi-level residences",
    nearbyLandmark: "Wattle Park and Deakin University Burwood Campus",
    distanceFromShowroom: "approximately 8km",
    climateNote: "Burwood's mature tree canopy provides natural cooling, but many older homes have single-glazed windows that benefit significantly from insulating blinds and curtains",
    popularProducts: ["honeycomb-blinds", "pinch-pleat-curtains", "basswood-shutters"],
    uniqueSellingPoint: "Our extensive experience with Burwood's heritage homes means we know exactly how to blend classic aesthetics with modern window furnishing technology."
  },
  {
    slug: "burwood-east",
    name: "Burwood East",
    localContext: "Positioned between Burwood and Glen Waverley, Burwood East is a family-oriented suburb with excellent schools and easy freeway access. The Burwood East Village provides local conveniences, while the suburb's residential streets feature well-maintained homes on generous blocks — many with large windows overlooking established gardens.",
    homeStyles: "1970s–80s brick family homes on large blocks, renovated residences, and new townhouse developments",
    nearbyLandmark: "Burwood East Village and Blackburn Lake Sanctuary",
    distanceFromShowroom: "approximately 9km",
    climateNote: "Large picture windows common in Burwood East's 1980s homes let in abundant light but can cause overheating — layered window treatments provide the ideal balance",
    popularProducts: ["roller-blinds", "sheer-curtains", "motorised-curtains"],
    uniqueSellingPoint: "We offer priority scheduling for Burwood East residents and can coordinate multi-room installations to minimise disruption to your household."
  },
  {
    slug: "ashburton",
    name: "Ashburton",
    localContext: "One of Melbourne's most coveted inner-south-east suburbs, Ashburton combines a charming village atmosphere with beautiful tree-lined streets and outstanding period homes. The Ashburton Village strip on High Street is a beloved local hub, and the suburb's proximity to Solway and Craig Burns reserves adds to its appeal. Homeowners here demand the finest quality in every aspect of their home.",
    homeStyles: "heritage Californian bungalows, Edwardian and art deco residences, and architect-designed contemporary homes",
    nearbyLandmark: "Ashburton Village and Warner Reserve",
    distanceFromShowroom: "approximately 7km",
    climateNote: "Ashburton's period homes often feature high ceilings, bay windows, and decorative architraves that require carefully considered window treatments to complement the architecture",
    popularProducts: ["basswood-shutters", "pinch-pleat-curtains", "sheer-curtains"],
    uniqueSellingPoint: "Our craftsmen specialise in bespoke solutions for Ashburton's heritage homes — from shutters that fit arched windows to curtains that complement ornate cornices."
  },
  {
    slug: "dandenong",
    name: "Dandenong",
    localContext: "A major commercial and multicultural hub in Melbourne's south-east, Dandenong is undergoing significant urban renewal. The Revitalising Central Dandenong project has transformed the city centre, and surrounding residential areas feature an energetic mix of established homes and new developments. Our window furnishing solutions cater to both residential and commercial properties throughout the precinct.",
    homeStyles: "post-war brick veneer homes, new apartment developments, and commercial properties in the revitalised CBD",
    nearbyLandmark: "Dandenong Market and Dandenong Plaza",
    distanceFromShowroom: "approximately 10km",
    climateNote: "Dandenong's urban density means many homes are close together, making privacy-focused solutions like blockout blinds and shutters particularly important",
    popularProducts: ["roller-blinds", "vertical-blinds", "pvc-shutters"],
    uniqueSellingPoint: "We serve both residential and commercial clients across Dandenong, with solutions that suit every budget from factory-direct basics to premium designer ranges."
  },
  {
    slug: "dandenong-north",
    name: "Dandenong North",
    localContext: "A sprawling family suburb north of the Dandenong CBD, Dandenong North is home to well-established residential streets, excellent schools, and easy access to EastLink and the Monash Freeway. Many homes here sit on generous blocks with mature gardens, and the suburb's diverse community values quality home improvements that enhance comfort and style.",
    homeStyles: "established 1970s–80s brick homes on large blocks, renovated family residences, and newer infill developments",
    nearbyLandmark: "Dandenong High School and Tirhatuan Park",
    distanceFromShowroom: "approximately 9km",
    climateNote: "The generous block sizes in Dandenong North mean homes often have multiple window aspects, requiring a coordinated approach to window treatments across different room orientations",
    popularProducts: ["roller-blinds", "blockout-curtains", "outdoor-blinds"],
    uniqueSellingPoint: "Our whole-home consultation approach is perfect for Dandenong North's larger properties — we assess every room and provide a coordinated design plan."
  },
  {
    slug: "noble-park",
    name: "Noble Park",
    localContext: "A vibrant, multicultural suburb with a strong sense of community, Noble Park is experiencing exciting renewal with the elevated rail project transforming the town centre. New parks, open spaces, and residential developments are emerging, while established streets retain their family-friendly character. Our window furnishings help Noble Park homeowners modernise their interiors with style.",
    homeStyles: "1960s–70s brick veneer family homes, new townhouse complexes, and renovated period residences",
    nearbyLandmark: "Ross Reserve and the Noble Park Aquatic Centre",
    distanceFromShowroom: "approximately 7km",
    climateNote: "Many Noble Park homes have large, unshaded windows that benefit from energy-efficient blinds to reduce heating and cooling costs",
    popularProducts: ["roller-blinds", "venetian-blinds", "honeycomb-blinds"],
    uniqueSellingPoint: "We offer multilingual support and a product range to suit every budget, making premium window furnishings accessible to all Noble Park families."
  },
  {
    slug: "noble-park-north",
    name: "Noble Park North",
    localContext: "A quiet residential area between Noble Park and Mulgrave, Noble Park North offers a peaceful suburban lifestyle with good access to schools, parks, and the Monash Freeway. The suburb's tree-lined streets and well-maintained homes create an attractive family environment where quality window furnishings make a real difference to daily comfort.",
    homeStyles: "solid 1970s–80s brick homes, modern dual-occupancy builds, and renovated family residences",
    nearbyLandmark: "Burden Park and Yarraman Station",
    distanceFromShowroom: "approximately 6km",
    climateNote: "Noble Park North's established streetscapes provide some natural shading, but many homes still benefit from thermal blinds to manage Melbourne's temperature extremes",
    popularProducts: ["roller-blinds", "blockout-curtains", "straight-drop-awnings"],
    uniqueSellingPoint: "Conveniently located between our Clayton showroom and the Dandenong service area, Noble Park North residents enjoy fast turnaround times and flexible appointment scheduling."
  },
  {
    slug: "keysborough",
    name: "Keysborough",
    localContext: "One of Melbourne's fastest-growing south-eastern suburbs, Keysborough blends established residential areas with exciting new estate developments. From the master-planned Keysborough South precinct to the leafy streets near Parkmore Shopping Centre, the suburb attracts families who value modern living with space. Our premium window furnishings are the perfect finishing touch for Keysborough's contemporary homes.",
    homeStyles: "brand-new estate homes, modern townhouses, and established 1990s–2000s family residences",
    nearbyLandmark: "Parkmore Shopping Centre and the Keysborough South estate",
    distanceFromShowroom: "approximately 8km",
    climateNote: "Keysborough's newer estates feature large windows and open-plan designs that require effective thermal management — motorised blinds with scheduling can significantly reduce energy costs",
    popularProducts: ["motorised-curtains", "roller-blinds", "outdoor-blinds"],
    uniqueSellingPoint: "We've furnished hundreds of new homes in Keysborough's growing estates — our team knows exactly how to complement modern open-plan architecture."
  },
  {
    slug: "moorabbin",
    name: "Moorabbin",
    localContext: "A well-connected suburb straddling the Frankston and Cranbourne rail lines, Moorabbin combines residential charm with a thriving commercial precinct. The suburb is known for its diverse mix of housing, from charming post-war homes to sleek new developments, and its proximity to Moorabbin Airport and Moorabbin Reserve adds character. Local homeowners value practical, stylish solutions for their windows.",
    homeStyles: "post-war weatherboard and brick homes, contemporary apartment buildings, and renovated character residences",
    nearbyLandmark: "Moorabbin Reserve and Moorabbin Airport",
    distanceFromShowroom: "approximately 7km",
    climateNote: "Moorabbin's flat terrain and proximity to Port Phillip Bay means homes can experience strong coastal winds and salt air, making durable, weather-resistant window treatments essential",
    popularProducts: ["pvc-shutters", "roller-blinds", "aluminium-shutters"],
    uniqueSellingPoint: "Our salt-air-resistant products are specifically chosen for bayside suburbs like Moorabbin, ensuring long-lasting beauty and performance."
  },
  {
    slug: "bentleigh",
    name: "Bentleigh",
    localContext: "A thriving inner-south-east suburb famous for its vibrant Centre Road shopping strip and excellent dining scene, Bentleigh has become one of Melbourne's most sought-after family suburbs. Its residential streets showcase a beautiful evolution of Melbourne architecture, from interwar bungalows to stunning modern renovations, and the recent level crossing removal has further enhanced the suburb's appeal.",
    homeStyles: "California bungalows, interwar brick homes, and high-end contemporary renovations and new builds",
    nearbyLandmark: "Centre Road shopping precinct and Victory Park",
    distanceFromShowroom: "approximately 6km",
    climateNote: "Bentleigh's mix of heritage and modern homes means window treatments must balance period charm with contemporary performance — layered solutions work beautifully here",
    popularProducts: ["basswood-shutters", "sheer-curtains", "s-fold-curtains"],
    uniqueSellingPoint: "We're the go-to choice for Bentleigh's renovation market — our consultants work closely with architects and builders to ensure window treatments integrate seamlessly into new designs."
  },
  {
    slug: "bentleigh-east",
    name: "Bentleigh East",
    localContext: "A family-focused suburb with top-rated schools and excellent parks, Bentleigh East is highly prized for its spacious blocks and community feel. The suburb features well-maintained homes from the 1960s onwards, many now being thoughtfully renovated. East Boundary Road and Centre Road provide excellent shopping, while Moorleigh Community Village offers recreation and leisure.",
    homeStyles: "1960s–80s brick family homes on spacious blocks, modern renovations, and new luxury townhouses",
    nearbyLandmark: "Moorleigh Community Village and Duncan MacKinnon Reserve",
    distanceFromShowroom: "approximately 5km",
    climateNote: "Bentleigh East's spacious homes often have multiple living areas with varying light conditions, requiring a tailored approach with different window treatments for each space",
    popularProducts: ["roller-blinds", "pinch-pleat-curtains", "motorised-curtains"],
    uniqueSellingPoint: "Our whole-home approach is ideal for Bentleigh East's spacious family homes — we design a cohesive window furnishing plan that ties every room together beautifully."
  },
  {
    slug: "ormond",
    name: "Ormond",
    localContext: "A compact, characterful suburb between Bentleigh and McKinnon, Ormond punches well above its weight with its charming village strip, excellent cafés, and strong community spirit. The recent level crossing removal has created new parkland, and the suburb's tree-lined streets feature a delightful collection of period homes alongside contemporary developments.",
    homeStyles: "Edwardian and interwar character homes, California bungalows, and modern townhouse infill",
    nearbyLandmark: "Ormond Station Village and Joyce Park",
    distanceFromShowroom: "approximately 7km",
    climateNote: "Ormond's period homes often feature bay windows, decorative ceilings, and timber sashes that require carefully considered window treatments to enhance rather than detract from character features",
    popularProducts: ["basswood-shutters", "sheer-curtains", "roman-blinds"],
    uniqueSellingPoint: "We have deep expertise in heritage window solutions — our plantation shutters and curtain tracks are custom-made to work with Ormond's unique period window shapes."
  },
  {
    slug: "mckinnon",
    name: "McKinnon",
    localContext: "Renowned for its outstanding school zone — McKinnon Secondary College is one of Melbourne's most sought-after state schools — this suburb commands premium property prices and attracts families who invest in quality at every level. The charming McKinnon Road strip and proximity to Bentleigh's amenities add to the suburb's appeal, while its residential streets feature beautifully maintained homes.",
    homeStyles: "well-maintained California bungalows, renovated interwar homes, and architect-designed contemporary residences",
    nearbyLandmark: "McKinnon Secondary College and McKinnon Reserve",
    distanceFromShowroom: "approximately 7km",
    climateNote: "McKinnon's premium homes often feature large, well-proportioned windows that benefit from luxury window treatments to match the high standard of the properties",
    popularProducts: ["sheer-curtains", "basswood-shutters", "motorised-curtains"],
    uniqueSellingPoint: "McKinnon homeowners expect the very best — our premium and designer fabric ranges, combined with expert installation, deliver the quality this prestigious suburb demands."
  },
  {
    slug: "highett",
    name: "Highett",
    localContext: "Once a quiet suburban pocket, Highett has transformed into one of Melbourne's most exciting suburbs thanks to the massive Highett Gasworks redevelopment and new Highett Village precinct. Alongside these modern developments, established residential streets retain their friendly, community feel with well-kept homes and excellent access to Southland Shopping Centre and the bay.",
    homeStyles: "post-war brick veneer homes, brand-new apartment and townhouse developments in the Gasworks precinct, and renovated family residences",
    nearbyLandmark: "Southland Shopping Centre and Sir William Fry Reserve",
    distanceFromShowroom: "approximately 8km",
    climateNote: "Highett's new developments feature floor-to-ceiling glazing that demands high-performance sun and heat management — motorised and automated solutions are increasingly popular here",
    popularProducts: ["motorised-curtains", "roller-blinds", "panel-glide-blinds"],
    uniqueSellingPoint: "We're the preferred supplier for Highett's new developments — our team has extensive experience fitting out modern apartments and townhouses with space-efficient, high-performance window treatments."
  },
  {
    slug: "cheltenham",
    name: "Cheltenham",
    localContext: "Straddling the bayside and south-eastern corridors, Cheltenham offers an attractive blend of coastal lifestyle and suburban convenience. The suburb is anchored by the massive Southland Shopping Centre and enjoys proximity to some of Melbourne's best beaches. Its residential areas feature a wide range of housing styles, from period homes near the station to modern estates closer to the coast.",
    homeStyles: "1950s–60s homes near the station, modern estates, and contemporary townhouse developments with a bayside aesthetic",
    nearbyLandmark: "Southland Shopping Centre and DFO South Wharf outlet",
    distanceFromShowroom: "approximately 9km",
    climateNote: "Cheltenham's proximity to Port Phillip Bay brings salt-laden air and coastal light conditions — UV-resistant fabrics and corrosion-proof hardware are essential for lasting performance",
    popularProducts: ["pvc-shutters", "roller-blinds", "outdoor-blinds"],
    uniqueSellingPoint: "Our bayside-specific product range features UV-stabilised fabrics, corrosion-resistant hardware, and salt-air-proof shutters that stand up to Cheltenham's coastal conditions."
  },
  {
    slug: "mentone",
    name: "Mentone",
    localContext: "A beloved bayside suburb where tree-lined streets meet sandy beaches, Mentone offers a relaxed coastal lifestyle with excellent amenities along its charming Mentone Parade shopping strip. The suburb's proximity to Mentone Beach and the Mentone Lifesaving Club defines its character, and homes here reflect the bayside premium — from gorgeous Edwardian and art deco residences to sleek contemporary builds maximising bay views.",
    homeStyles: "heritage Edwardian and art deco homes, contemporary beachside residences, and modern townhouse developments",
    nearbyLandmark: "Mentone Beach and Mentone Lifesaving Club",
    distanceFromShowroom: "approximately 10km",
    climateNote: "Mentone's coastal position means homes face strong UV exposure and sea breezes — window treatments must handle salt air while managing intense reflected light from the bay",
    popularProducts: ["aluminium-shutters", "sheer-curtains", "motorised-curtains"],
    uniqueSellingPoint: "Our coastal-grade products are specifically designed for bayside living — from aluminium shutters that resist salt corrosion to UV-blocking sheers that protect your furnishings."
  },
  {
    slug: "parkdale",
    name: "Parkdale",
    localContext: "A quiet, family-friendly bayside suburb between Mentone and Mordialloc, Parkdale offers a genuine coastal village feel with easy access to beautiful beaches and the Parkdale Plaza shopping precinct. Its residential streets are lined with established homes, many with sea views or glimpses, and the suburb's relaxed atmosphere makes it a hidden gem on Melbourne's bayside.",
    homeStyles: "established 1960s–70s homes with potential for renovation, coastal-style contemporary builds, and character beach cottages",
    nearbyLandmark: "Parkdale Beach and Parkdale Plaza",
    distanceFromShowroom: "approximately 11km",
    climateNote: "Parkdale's beach proximity means intense UV and coastal glare — quality window treatments protect interiors while framing bay views beautifully",
    popularProducts: ["sheer-curtains", "pvc-shutters", "outdoor-blinds"],
    uniqueSellingPoint: "We understand bayside living — our range includes UV-resistant sheers that frame your bay views, waterproof shutters for wet areas, and outdoor blinds that extend your entertaining season."
  },
  {
    slug: "mordialloc",
    name: "Mordialloc",
    localContext: "Centred around the picturesque Mordialloc Creek and its bustling café strip, Mordialloc is a vibrant bayside suburb with a distinct holiday atmosphere. The suburb's foreshore, pier, and creek precinct are major drawcards, while residential streets feature an eclectic mix of beach cottages, renovated homes, and striking modern builds designed to capture coastal light and views.",
    homeStyles: "renovated beach cottages, contemporary coastal homes, and modern apartment developments near the creek precinct",
    nearbyLandmark: "Mordialloc Pier, Mordialloc Creek, and the foreshore café strip",
    distanceFromShowroom: "approximately 12km",
    climateNote: "Mordialloc's fully coastal environment demands the highest level of UV protection and salt resistance — every product we recommend is tested for bayside durability",
    popularProducts: ["aluminium-shutters", "pvc-shutters", "cafe-blinds"],
    uniqueSellingPoint: "As the furthest bayside suburb in our service area, Mordialloc clients receive the same premium service — and our coastal-specialist consultants ensure every product recommendation is built to last in the seaside environment."
  },
];

// Product-specific intro templates that combine with suburb data for unique content
export const productSeoTemplates: Record<string, ProductSeoTemplate> = {
  "roller-blinds": {
    slug: "roller-blinds",
    introTemplate: "Transform your {suburb} home with our premium roller blinds — the most versatile and popular window covering in Melbourne's south-east. Whether your home is {homeStyles}, our custom roller blinds deliver clean lines, exceptional light control, and effortless operation. With our showroom {distance} from {suburb}, you'll enjoy a seamless experience from consultation to installation.",
    localBenefitTemplate: "{climate}. Our roller blinds are available in sunscreen, light-filtering, and complete blockout fabrics to address exactly this, keeping your {suburb} home comfortable year-round while reducing energy costs.",
    whyPopularTemplate: "Roller blinds remain the number one choice for {suburb} homeowners thanks to their sleek profile, low maintenance, and compatibility with motorisation and smart home systems. Near {landmark}, many of our clients choose motorised roller blinds for their modern homes."
  },
  "venetian-blinds": {
    slug: "venetian-blinds",
    introTemplate: "Add timeless sophistication to your {suburb} home with our premium venetian blinds. Perfect for {homeStyles}, venetians offer unmatched control over light and privacy with a simple tilt of the slats. Our Clayton showroom is {distance} from {suburb}, making it easy to browse our full range of timber, aluminium, and PVC options.",
    localBenefitTemplate: "{climate}. Venetian blinds let you fine-tune light levels throughout the day, directing sunlight where you want it while maintaining airflow — ideal for the {suburb} lifestyle.",
    whyPopularTemplate: "Venetian blinds are a classic choice for {suburb} homes, particularly those near {landmark} where style and functionality go hand in hand. Our range includes premium basswood for living areas and moisture-resistant options for kitchens and bathrooms."
  },
  "vertical-blinds": {
    slug: "vertical-blinds",
    introTemplate: "For the large windows and sliding doors common in {suburb} homes, our vertical blinds offer the ideal solution. Designed to complement {homeStyles}, they provide smooth operation, excellent light control, and a clean contemporary look that enhances any room.",
    localBenefitTemplate: "{climate}. Vertical blinds are particularly effective at managing light through wide windows and glass doors, which are a feature of many {suburb} properties.",
    whyPopularTemplate: "Many {suburb} families choose vertical blinds for their open-plan living areas and sliding door access to outdoor spaces. Near {landmark}, our vertical blinds are a trusted solution for both residential and commercial properties."
  },
  "roman-blinds": {
    slug: "roman-blinds",
    introTemplate: "Bring elegance and warmth to your {suburb} home with our custom roman blinds. Their soft, horizontal pleats create a luxurious feel that's perfectly suited to {homeStyles}. Visit our showroom {distance} from {suburb} to explore our extensive fabric collection.",
    localBenefitTemplate: "{climate}. Roman blinds provide gentle light filtration and an insulating layer that helps maintain comfortable temperatures in your {suburb} home across all seasons.",
    whyPopularTemplate: "Roman blinds are a favourite among {suburb} homeowners who want the softness of curtains with the precision of blinds. Properties near {landmark} often feature roman blinds in living rooms and bedrooms for their refined aesthetic."
  },
  "honeycomb-blinds": {
    slug: "honeycomb-blinds",
    introTemplate: "Maximise energy efficiency in your {suburb} home with our innovative honeycomb blinds. Their unique cellular structure traps air to insulate your windows, making them ideal for {homeStyles} where comfort and sustainability matter.",
    localBenefitTemplate: "{climate}. Honeycomb blinds can reduce heat transfer through windows by up to 50%, helping {suburb} homeowners save significantly on heating and cooling bills throughout the year.",
    whyPopularTemplate: "Energy-conscious {suburb} residents near {landmark} are increasingly choosing honeycomb blinds for their proven insulation performance and soft, modern appearance."
  },
  "panel-glide-blinds": {
    slug: "panel-glide-blinds",
    introTemplate: "Create a striking contemporary statement in your {suburb} home with our panel glide blinds. Their large, seamless fabric panels glide smoothly on a track, making them perfect for {homeStyles} with wide windows, bi-fold doors, or open-plan layouts.",
    localBenefitTemplate: "{climate}. Panel glide blinds allow you to control exactly how much light enters your space, with multiple panels that can be positioned independently for the perfect balance.",
    whyPopularTemplate: "Panel glide blinds are increasingly popular in {suburb}'s modern developments near {landmark}, where their clean lines and versatile operation complement contemporary architecture beautifully."
  },
  "sheer-curtains": {
    slug: "sheer-curtains",
    introTemplate: "Invite natural light into your {suburb} home while maintaining elegant daytime privacy with our premium sheer curtains. Perfectly suited to {homeStyles}, our sheers create an airy, luminous atmosphere that transforms everyday living spaces into something special.",
    localBenefitTemplate: "{climate}. Sheer curtains soften harsh sunlight and reduce UV damage to furniture and floors, while keeping your {suburb} home feeling bright, open, and connected to the outdoors.",
    whyPopularTemplate: "Sheer curtains are a signature choice for {suburb}'s most stylish homes near {landmark}. Many of our clients pair sheers with blockout curtains or roller blinds for a layered look that offers complete versatility."
  },
  "blockout-curtains": {
    slug: "blockout-curtains",
    introTemplate: "Achieve total darkness and privacy in your {suburb} home with our premium blockout curtains. Expertly crafted for {homeStyles}, they deliver complete light blocking, thermal insulation, and noise reduction — everything you need for a restful retreat.",
    localBenefitTemplate: "{climate}. Our blockout curtains create a thermal barrier that keeps your {suburb} home cooler in summer and warmer in winter, significantly reducing energy consumption.",
    whyPopularTemplate: "Blockout curtains are essential for {suburb} bedrooms and media rooms, particularly in homes near {landmark} where external light and street noise can impact comfort."
  },
  "s-fold-curtains": {
    slug: "s-fold-curtains",
    introTemplate: "Elevate your {suburb} interior with the contemporary elegance of S-fold curtains. Their signature wave-like drape creates a modern, flowing silhouette perfectly complementing {homeStyles}. Our showroom is {distance} from {suburb} — come see the difference in person.",
    localBenefitTemplate: "{climate}. S-fold curtains offer a streamlined look with consistent folds, providing effective light control without the bulk of traditional heading styles.",
    whyPopularTemplate: "S-fold curtains are the go-to choice for design-conscious {suburb} homeowners near {landmark}, offering that effortless designer look that transforms any room."
  },
  "pinch-pleat-curtains": {
    slug: "pinch-pleat-curtains",
    introTemplate: "Add classic sophistication to your {suburb} home with our expertly tailored pinch pleat curtains. This timeless heading style creates structured, elegant folds that suit {homeStyles} beautifully.",
    localBenefitTemplate: "{climate}. The full, generous drape of pinch pleat curtains provides excellent insulation and light control, keeping your {suburb} home comfortable in every season.",
    whyPopularTemplate: "Pinch pleat curtains remain a distinguished choice for {suburb} homes near {landmark}, where traditional elegance meets modern living."
  },
  "eyelet-curtains": {
    slug: "eyelet-curtains",
    introTemplate: "Add relaxed style to your {suburb} home with our contemporary eyelet curtains. Featuring metal rings that create soft, even folds, they're an effortlessly chic option for {homeStyles}.",
    localBenefitTemplate: "{climate}. Eyelet curtains glide smoothly along the rod, making them easy to open and close — a practical advantage in busy {suburb} households.",
    whyPopularTemplate: "Eyelet curtains are popular among {suburb} homeowners near {landmark} for their modern look, easy operation, and excellent value."
  },
  "motorised-curtains": {
    slug: "motorised-curtains",
    introTemplate: "Experience the ultimate in luxury and convenience with motorised curtains for your {suburb} home. Perfect for {homeStyles}, our automated systems let you control your curtains via remote, app, or voice — transforming your daily living experience.",
    localBenefitTemplate: "{climate}. Motorised curtains can be programmed to open and close at specific times, automatically managing sun exposure and energy efficiency in your {suburb} home.",
    whyPopularTemplate: "Motorised curtains are the fastest-growing product in {suburb}, especially in smart homes near {landmark}. Over 75% of our curtain installations now include motorisation."
  },
  "basswood-shutters": {
    slug: "basswood-shutters",
    introTemplate: "Enhance your {suburb} home with the natural warmth and beauty of premium basswood shutters. Hand-crafted to complement {homeStyles}, our timber shutters add lasting value and timeless elegance to any room.",
    localBenefitTemplate: "{climate}. Basswood shutters provide excellent insulation and precise light control through adjustable louvres, helping maintain comfortable temperatures throughout your {suburb} home.",
    whyPopularTemplate: "Basswood shutters are the premier choice for {suburb}'s finest homes near {landmark}, adding architectural beauty while providing practical light and privacy control."
  },
  "pvc-shutters": {
    slug: "pvc-shutters",
    introTemplate: "Get the classic shutter look with worry-free durability in your {suburb} home. Our PVC shutters are 100% waterproof, termite-proof, and virtually maintenance-free — ideal for {homeStyles} and especially bathrooms and wet areas.",
    localBenefitTemplate: "{climate}. PVC shutters won't warp, fade, or deteriorate in Melbourne's variable climate, making them a smart long-term investment for {suburb} homeowners.",
    whyPopularTemplate: "PVC shutters are incredibly popular in {suburb} homes near {landmark} for their durability, clean appearance, and exceptional value compared to timber alternatives."
  },
  "aluminium-shutters": {
    slug: "aluminium-shutters",
    introTemplate: "Extend your living space with our weather-resistant aluminium shutters, designed to withstand Melbourne's harshest conditions. Perfect for the outdoor areas of {homeStyles} in {suburb}, they combine security with sophisticated style.",
    localBenefitTemplate: "{climate}. Our powder-coated aluminium shutters resist corrosion, fading, and impact — ensuring they look great on your {suburb} home for decades.",
    whyPopularTemplate: "Aluminium shutters are the smart choice for {suburb} homes near {landmark} that want outdoor protection without compromising on style."
  },
  "bifold-shutters": {
    slug: "bifold-shutters",
    introTemplate: "Open up your {suburb} home with our elegant bi-fold shutters. They fold back completely to connect indoor and outdoor living — ideal for {homeStyles} with servery windows, entertaining areas, or room dividers.",
    localBenefitTemplate: "{climate}. Bi-fold shutters give you full control — close them for privacy and insulation, or fold them away to flood your {suburb} home with natural light and fresh air.",
    whyPopularTemplate: "Bi-fold shutters are a favourite for {suburb} renovations near {landmark}, creating a seamless flow between kitchen and outdoor entertaining areas."
  },
  "sliding-shutters": {
    slug: "sliding-shutters",
    introTemplate: "Save space and add style with our sliding shutters — perfect for {suburb} homes where traditional shutters won't fit. Designed for {homeStyles}, they glide smoothly on a track and look stunning.",
    localBenefitTemplate: "{climate}. Sliding shutters are ideal for covering large sliding doors and windows in your {suburb} home without taking up swing space.",
    whyPopularTemplate: "Sliding shutters are gaining popularity in {suburb}'s newer homes near {landmark}, where space efficiency and modern design are priorities."
  },
  "specialty-shape-shutters": {
    slug: "specialty-shape-shutters",
    introTemplate: "Dress the undressable windows in your {suburb} home with our custom specialty shape shutters. Whether it's arches, circles, or triangles in {homeStyles}, we create shutters that fit perfectly and look sensational.",
    localBenefitTemplate: "{climate}. Specialty shape shutters ensure even your most unusual windows in {suburb} get the protection, privacy, and beauty they deserve.",
    whyPopularTemplate: "Heritage and architect-designed homes near {landmark} in {suburb} often feature unique window shapes that only custom shutters can properly address."
  },
  "folding-arm-awnings": {
    slug: "folding-arm-awnings",
    introTemplate: "Create the perfect outdoor entertaining space in your {suburb} home with our premium folding arm awnings. Self-supporting and extendable up to 4 metres, they're ideal for the outdoor lifestyles enjoyed in {homeStyles}.",
    localBenefitTemplate: "{climate}. Our folding arm awnings provide instant shade when you need it and retract completely when you don't — keeping your {suburb} outdoor area versatile year-round.",
    whyPopularTemplate: "Folding arm awnings are a staple for {suburb} homes near {landmark}, where outdoor dining and entertaining are a way of life."
  },
  "straight-drop-awnings": {
    slug: "straight-drop-awnings",
    introTemplate: "Protect your {suburb} outdoor area from sun, wind, and rain with our versatile straight drop awnings. Rolling down vertically, they're the simplest way to enclose verandahs and pergolas on {homeStyles}.",
    localBenefitTemplate: "{climate}. Straight drop awnings create a comfortable outdoor room by blocking direct sun and reducing wind exposure — extending the usability of your {suburb} outdoor space across seasons.",
    whyPopularTemplate: "Straight drop awnings are widely used across {suburb}, particularly near {landmark}, to transform open pergolas and patios into sheltered, year-round living areas."
  },
  "pivot-arm-awnings": {
    slug: "pivot-arm-awnings",
    introTemplate: "Shade your windows without blocking the view with our classic pivot arm awnings — a favourite for {homeStyles} in {suburb}. They project outward at adjustable angles, letting light and air in while keeping heat out.",
    localBenefitTemplate: "{climate}. Pivot arm awnings are particularly effective on north and west-facing windows in {suburb}, reducing indoor temperatures by shading glass before the heat enters.",
    whyPopularTemplate: "Pivot arm awnings are a trusted choice for {suburb} homes near {landmark}, especially heritage properties where maintaining the original aesthetic is important."
  },
  "motorised-awnings": {
    slug: "motorised-awnings",
    introTemplate: "Effortless shade at the touch of a button — our motorised awnings are perfect for busy {suburb} households with {homeStyles}. Integrate with smart home systems for fully automated sun protection.",
    localBenefitTemplate: "{climate}. With built-in wind and sun sensors, our motorised awnings respond automatically to changing weather in {suburb}, protecting your investment and keeping you comfortable.",
    whyPopularTemplate: "Motorised awnings are the premium choice for {suburb} homes near {landmark}, combining convenience with smart technology for effortless outdoor living."
  },
  "outdoor-blinds": {
    slug: "outdoor-blinds",
    introTemplate: "Turn your {suburb} patio into an all-weather living room with our premium outdoor blinds. Featuring zip-track technology and UV-resistant fabrics, they're engineered for {homeStyles} that embrace outdoor living.",
    localBenefitTemplate: "{climate}. Our outdoor blinds block up to 99% of UV rays and provide wind and rain protection, letting you enjoy your {suburb} outdoor space in comfort all year round.",
    whyPopularTemplate: "Outdoor blinds are essential for {suburb} entertainers near {landmark}, creating protected alfresco spaces that can be used rain, hail, or shine."
  },
  "cafe-blinds": {
    slug: "cafe-blinds",
    introTemplate: "Enclose your {suburb} outdoor area with crystal-clear café blinds that protect without blocking the view. Available in clear and tinted PVC, they're perfect for the entertaining-focused lifestyles common in {homeStyles}.",
    localBenefitTemplate: "{climate}. Café blinds create a weatherproof barrier while maintaining full visibility, so you can enjoy your {suburb} garden views even on Melbourne's unpredictable days.",
    whyPopularTemplate: "Café blinds are a popular choice for both homes and businesses in {suburb} near {landmark}, providing affordable weather protection that extends usable outdoor space."
  },
};

/**
 * Get populated content for a suburb+product combination.
 * Returns unique, SEO-differentiated text by merging suburb profiles with product templates.
 */
export const getSuburbProductContent = (suburbSlug: string, productSlug: string) => {
  const profile = suburbSeoProfiles.find(s => s.slug === suburbSlug);
  const template = productSeoTemplates[productSlug];

  if (!profile || !template) return null;

  const replacePlaceholders = (text: string) => {
    return text
      .replace(/{suburb}/g, profile.name)
      .replace(/{homeStyles}/g, profile.homeStyles)
      .replace(/{landmark}/g, profile.nearbyLandmark)
      .replace(/{distance}/g, profile.distanceFromShowroom)
      .replace(/{climate}/g, profile.climateNote);
  };

  return {
    intro: replacePlaceholders(template.introTemplate),
    localBenefit: replacePlaceholders(template.localBenefitTemplate),
    whyPopular: replacePlaceholders(template.whyPopularTemplate),
    localContext: profile.localContext,
    uniqueSellingPoint: profile.uniqueSellingPoint,
    nearbyLandmark: profile.nearbyLandmark,
    distanceFromShowroom: profile.distanceFromShowroom,
    isEnhanced: true,
  };
};
