/**
 * Per-suburb geographic coordinates used to enrich LocalBusiness / Service
 * JSON-LD schema. Accurate suburb-level lat/lng helps Google understand
 * the precise area each landing page covers (vs. only the Clayton showroom).
 *
 * Falls back to Clayton showroom coordinates for any suburb not listed.
 */
export interface SuburbGeo {
  latitude: number;
  longitude: number;
  /** Approximate suburb radius in metres for GeoCircle serviceArea. */
  radiusMeters: number;
}

export const SHOWROOM_GEO: SuburbGeo = {
  latitude: -37.9254,
  longitude: 145.1209,
  radiusMeters: 3000,
};

export const suburbCoordinates: Record<string, SuburbGeo> = {
  "mount-waverley": { latitude: -37.8773, longitude: 145.1289, radiusMeters: 3500 },
  "glen-waverley": { latitude: -37.8807, longitude: 145.1648, radiusMeters: 3500 },
  "wheelers-hill": { latitude: -37.9066, longitude: 145.1873, radiusMeters: 3500 },
  "notting-hill": { latitude: -37.9046, longitude: 145.1283, radiusMeters: 1500 },
  "syndal": { latitude: -37.8839, longitude: 145.1497, radiusMeters: 1500 },
  "clayton": { latitude: -37.9254, longitude: 145.1209, radiusMeters: 2500 },
  "clayton-south": { latitude: -37.9421, longitude: 145.1247, radiusMeters: 2500 },
  "oakleigh": { latitude: -37.9000, longitude: 145.0883, radiusMeters: 2000 },
  "oakleigh-south": { latitude: -37.9180, longitude: 145.0890, radiusMeters: 2000 },
  "huntingdale": { latitude: -37.9132, longitude: 145.1019, radiusMeters: 1500 },
  "springvale": { latitude: -37.9489, longitude: 145.1503, radiusMeters: 3000 },
  "springvale-south": { latitude: -37.9650, longitude: 145.1493, radiusMeters: 2500 },
  "mulgrave": { latitude: -37.9259, longitude: 145.1746, radiusMeters: 3000 },
  "chadstone": { latitude: -37.8881, longitude: 145.0970, radiusMeters: 2000 },
  "ashwood": { latitude: -37.8669, longitude: 145.1023, radiusMeters: 2000 },
  "burwood": { latitude: -37.8508, longitude: 145.1129, radiusMeters: 3000 },
  "burwood-east": { latitude: -37.8508, longitude: 145.1500, radiusMeters: 3000 },
  "ashburton": { latitude: -37.8627, longitude: 145.0801, radiusMeters: 2000 },
  "dandenong": { latitude: -37.9901, longitude: 145.2098, radiusMeters: 2500 },
  "dandenong-north": { latitude: -37.9558, longitude: 145.2143, radiusMeters: 2500 },
  "noble-park": { latitude: -37.9665, longitude: 145.1761, radiusMeters: 2500 },
  "noble-park-north": { latitude: -37.9513, longitude: 145.1908, radiusMeters: 2500 },
  "keysborough": { latitude: -38.0054, longitude: 145.1674, radiusMeters: 2500 },
  "moorabbin": { latitude: -37.9344, longitude: 145.0368, radiusMeters: 2500 },
  "bentleigh": { latitude: -37.9175, longitude: 145.0369, radiusMeters: 2500 },
  "bentleigh-east": { latitude: -37.922, longitude: 145.0666, radiusMeters: 2500 },
  "ormond": { latitude: -37.9043, longitude: 145.0395, radiusMeters: 2500 },
  "mckinnon": { latitude: -37.9115, longitude: 145.0381, radiusMeters: 2500 },
  "highett": { latitude: -37.9484, longitude: 145.0419, radiusMeters: 2500 },
  "cheltenham": { latitude: -37.967, longitude: 145.0547, radiusMeters: 2500 },
  "mentone": { latitude: -37.9836, longitude: 145.0663, radiusMeters: 2500 },
  "parkdale": { latitude: -37.9925, longitude: 145.0756, radiusMeters: 2500 },
  "mordialloc": { latitude: -38.0059, longitude: 145.0873, radiusMeters: 2500 },
  "balwyn": { latitude: -37.8092, longitude: 145.0834, radiusMeters: 2500 },
  "camberwell": { latitude: -37.8385, longitude: 145.0741, radiusMeters: 2500 },
  "hawthorn": { latitude: -37.8244, longitude: 145.0317, radiusMeters: 2500 },
  "kew": { latitude: -37.8034, longitude: 145.0333, radiusMeters: 2500 },
  "malvern": { latitude: -37.8576, longitude: 145.0351, radiusMeters: 2500 },
  "toorak": { latitude: -37.8508, longitude: 145.0137, radiusMeters: 2500 },
  "caulfield": { latitude: -37.8773, longitude: 145.0423, radiusMeters: 2500 },
  "brighton": { latitude: -37.9082, longitude: 144.9958, radiusMeters: 2500 },
  "hampton": { latitude: -37.9381, longitude: 145.0015, radiusMeters: 2500 },
  "sandringham": { latitude: -37.9503, longitude: 145.0044, radiusMeters: 2500 },
  "beaumaris": { latitude: -37.9822, longitude: 145.0389, radiusMeters: 2500 },
  "mount-eliza": { latitude: -38.1838, longitude: 145.0893, radiusMeters: 2500 },
};

export const getSuburbGeo = (slug: string): SuburbGeo =>
  suburbCoordinates[slug] ?? SHOWROOM_GEO;
