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
};

export const getSuburbGeo = (slug: string): SuburbGeo =>
  suburbCoordinates[slug] ?? SHOWROOM_GEO;
