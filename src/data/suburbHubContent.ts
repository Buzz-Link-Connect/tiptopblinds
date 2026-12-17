import { getAllSuburbs, type Suburb } from "@/data/serviceAreas";
import { getSuburbGeo, SHOWROOM_GEO } from "@/data/suburbCoordinates";

export interface PopularProduct {
  name: string;
  href: string;
  note: string;
}

export interface NearbyProject {
  title: string;
  location: string;
  href: string;
  image: string;
  description: string;
}

const popularProducts: Record<"bayside" | "innerEast" | "southEast", PopularProduct[]> = {
  bayside: [
    { name: "Outdoor blinds", href: "/products/outdoor/zipscreens", note: "Create a more sheltered outdoor area for changing Melbourne weather." },
    { name: "Folding arm awnings", href: "/products/awnings/folding-arm-awnings", note: "Add flexible shade over decks, patios and outdoor dining areas." },
    { name: "Sheer curtains", href: "/products/curtains/sheer-curtains", note: "Soften bright daylight while keeping rooms open and welcoming." },
    { name: "Roller blinds", href: "/products/blinds/roller-blinds", note: "Choose simple light, privacy and blockout control for everyday rooms." },
  ],
  innerEast: [
    { name: "Sheer curtains", href: "/products/curtains/sheer-curtains", note: "Bring softness to tall windows and layer with a blockout treatment." },
    { name: "Roman blinds", href: "/products/curtains/roman-blinds", note: "A tailored fabric option that works well with detailed interiors." },
    { name: "Plantation shutters", href: "/products/shutters", note: "Control light and privacy with a clean finish made for each opening." },
    { name: "Double curtains (sheer + blockout)", href: "/products/curtains/double-curtains", note: "Improve privacy and room darkening in bedrooms and living spaces." },
  ],
  southEast: [
    { name: "Roller blinds", href: "/products/blinds/roller-blinds", note: "A practical made-to-measure choice for privacy and daily light control." },
    { name: "Sheer curtains", href: "/products/curtains/sheer-curtains", note: "Filter daylight and add a soft finish to living and dining rooms." },
    { name: "Plantation shutters", href: "/products/shutters", note: "A durable option for adjustable privacy and a neat built-in look." },
    { name: "Motorised curtains", href: "/products/motorisation/motorised-curtains", note: "Make wide or hard-to-reach windows easier to use every day." },
  ],
};

const projects: Record<string, NearbyProject> = {
  highett: { title: "Highett townhouse project", location: "Highett VIC 3190", href: "/projects/highett", image: "/projects/highett-townhouses/highett-townhouses-8.jpg", description: "See how S-fold sheers and double curtains were used across two contemporary Highett townhouses." },
  malvern: { title: "Malvern period-home project", location: "Malvern VIC", href: "/projects/malvern", image: "/projects/malvern/malvern-period-home-118.jpg", description: "See shutters, S-fold sheers and pinch-pleat curtains fitted through a renovated Edwardian home." },
  kew: { title: "Kew architectural project", location: "Kew VIC", href: "/projects/kew", image: "/projects/kew/hero.jpg", description: "See motorised S-fold sheers and a six-metre void curtain in this Kew residence." },
  "mount-eliza": { title: "Mount Eliza coastal project", location: "Mount Eliza VIC", href: "/projects/mount-eliza", image: "/projects/mount-eliza/me-39.jpg", description: "See layered S-fold sheers and motorised blockout blinds in a light-filled coastal home." },
  caulfield: { title: "Recent work in Caulfield North", location: "Caulfield North VIC", href: "/projects/caulfield-north", image: "/projects/caulfield-north/hero.jpg", description: "See sheers, double curtains, curved tracks and shutters fitted in a contemporary home nearby." },
  "glen-waverley": { title: "Glen Waverley motorised project", location: "Glen Waverley VIC", href: "/projects/glen-waverley", image: "/projects/glen-waverley/hero.jpg", description: "See motorised sheers and roller blinds planned for a home with a six-metre void." },
  hawthorn: { title: "Recent work in Hawthorn East", location: "Hawthorn East VIC", href: "/projects/hawthorn-east", image: "/projects/hawthorn-east/hero.jpg", description: "See layered sheers, pelmets and linen drapery used throughout a full renovation nearby." },
  ashburton: { title: "Recent work near Ashburton", location: "Glen Iris VIC", href: "/projects/glen-iris", image: "/projects/glen-iris/hero.jpg", description: "See motorised sheers, roller blinds and bathroom shutters in a custom Glen Iris home nearby." },
};

const introOpeners = [
  (s: Suburb) => `We measure and install made-to-measure window furnishings throughout ${s.name} ${s.postcode}.`,
  (s: Suburb) => `${s.name} homeowners can book our team for a free in-home measure and quote across postcode ${s.postcode}.`,
  (s: Suburb) => `Our Clayton team supplies and installs blinds, curtains, shutters and outdoor shade across ${s.name} ${s.postcode}.`,
  (s: Suburb) => `If you are updating windows in ${s.name} ${s.postcode}, our team can bring samples and measure at your home.`,
  (s: Suburb) => `Tip Top Blinds provides free measure and quote visits for homes across ${s.name} ${s.postcode}.`,
];

const allSuburbs = getAllSuburbs();

export const getHubAreaType = (suburb: Suburb): "bayside" | "innerEast" | "southEast" => {
  if (suburb.region === "Bayside & Peninsula" || suburb.region === "Cheltenham & Surrounds") return "bayside";
  if (suburb.region === "Inner East" || ["ashburton", "burwood", "camberwell", "hawthorn", "kew", "malvern", "toorak", "caulfield", "ormond", "mckinnon"].includes(suburb.slug)) return "innerEast";
  return "southEast";
};

const radians = (degrees: number) => degrees * Math.PI / 180;

export const getApproxDrivingDistanceKm = (suburbSlug: string): number => {
  const target = getSuburbGeo(suburbSlug);
  const earthRadiusKm = 6371;
  const latDelta = radians(target.latitude - SHOWROOM_GEO.latitude);
  const lonDelta = radians(target.longitude - SHOWROOM_GEO.longitude);
  const a = Math.sin(latDelta / 2) ** 2 + Math.cos(radians(SHOWROOM_GEO.latitude)) * Math.cos(radians(target.latitude)) * Math.sin(lonDelta / 2) ** 2;
  const directKm = earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  if (directKm < 1) return 1;
  return Math.max(2, Math.round(directKm * 1.25));
};

export const getNeighbouringSuburbs = (suburb: Suburb, limit = 3): Suburb[] => {
  const regionSuburbs = allSuburbs.filter((item) => item.region === suburb.region && item.slug !== suburb.slug);
  const target = getSuburbGeo(suburb.slug);
  return regionSuburbs
    .map((item) => {
      const geo = getSuburbGeo(item.slug);
      return { item, score: (geo.latitude - target.latitude) ** 2 + (geo.longitude - target.longitude) ** 2 };
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map(({ item }) => item);
};

export const getSuburbHubContent = (suburb: Suburb) => {
  const distanceKm = getApproxDrivingDistanceKm(suburb.slug);
  const neighbours = getNeighbouringSuburbs(suburb);
  const neighbourNames = neighbours.map((item) => item.name);
  const neighbourText = neighbourNames.length > 1
    ? `${neighbourNames.slice(0, -1).join(", ")} and ${neighbourNames.at(-1)}`
    : neighbourNames[0] ?? "nearby Melbourne suburbs";
  const variant = allSuburbs.findIndex((item) => item.slug === suburb.slug) % introOpeners.length;
  const areaType = getHubAreaType(suburb);
  const opener = introOpeners[variant](suburb);
  const localOpener = suburb.slug === "dandenong-north" ? opener.replace("Our Clayton team", "Our team") : opener;
  const showroomSentence = suburb.slug === "clayton"
    ? "Our showroom and factory are right here in Clayton at 46–50 Buckland Street, Clayton VIC 3168, so you can compare working displays before choosing."
    : `The Clayton factory and showroom is about ${distanceKm} km away by road, so you can compare working displays before choosing.`;
  const introduction = `${localOpener} ${showroomSentence} We also work in nearby ${neighbourText}, making it easy to plan one room or a full-home update.`;
  const faqs = [
    { question: `Do you measure and install in ${suburb.name}?`, answer: `Yes. We visit homes in ${suburb.name} and nearby suburbs for a free measure and quote. We bring suitable samples, check each window and arrange installation once your made-to-measure products are ready.` },
    { question: `How far is the Clayton showroom from ${suburb.name}?`, answer: suburb.slug === "clayton" ? "Our showroom and factory are right here in Clayton at 46–50 Buckland Street, Clayton VIC 3168." : `The Clayton factory and showroom at 46–50 Buckland Street is about ${distanceKm} km from the centre of ${suburb.name}. The distance is an approximate road distance, so your trip can vary with your starting point and route.` },
    { question: `How long does installation take in ${suburb.name}?`, answer: `Timing depends on the product, number of windows and installation details. We confirm the expected timing with your written quote. Where timing is critical, ask whether a 7–10 working-day rush job is available for your order. Our workmanship is covered by a five-year warranty.` },
  ];
  return { distanceKm, neighbours, introduction, products: popularProducts[areaType], project: projects[suburb.slug], faqs };
};
