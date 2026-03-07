// ──────────────────────────────────────────────
// Estimator configuration – JSON-driven so it
// can later be loaded from the DB admin panel.
// ──────────────────────────────────────────────

export interface PriceBand {
  small: [number, number];   // width < 1200mm
  medium: [number, number];  // 1200–2000mm
  large: [number, number];   // > 2000mm
}

export interface ProductConfig {
  id: string;
  label: string;
  category: 'internal' | 'external';
  phase: 1 | 2;
  enabled: boolean;
  priceBands: PriceBand;
  materialOptions?: string[];
  fabricTiers?: string[];
  motorisable: boolean;
  icon: string; // lucide icon name
}

export const PRODUCTS: ProductConfig[] = [
  // ── Internal ──
  {
    id: 'roller-blinds',
    label: 'Roller Blinds',
    category: 'internal',
    phase: 1,
    enabled: true,
    priceBands: { small: [180, 320], medium: [250, 450], large: [380, 650] },
    materialOptions: ['Blockout', 'Light Filtering', 'Sunscreen'],
    fabricTiers: ['Standard', 'Premium'],
    motorisable: true,
    icon: 'Blinds',
  },
  {
    id: 'double-roller-blinds',
    label: 'Double Roller Blinds',
    category: 'internal',
    phase: 1,
    enabled: true,
    priceBands: { small: [280, 450], medium: [400, 700], large: [650, 950] },
    materialOptions: ['Blockout + Sunscreen', 'Blockout + Light Filtering'],
    fabricTiers: ['Standard', 'Premium'],
    motorisable: true,
    icon: 'Layers',
  },
  {
    id: 'roman-blinds',
    label: 'Roman Blinds',
    category: 'internal',
    phase: 1,
    enabled: true,
    priceBands: { small: [250, 450], medium: [400, 700], large: [650, 1000] },
    materialOptions: ['Light Filtering', 'Blockout'],
    fabricTiers: ['Standard', 'Premium'],
    motorisable: true,
    icon: 'PanelTop',
  },
  {
    id: 'venetian-blinds',
    label: 'Venetian Blinds',
    category: 'internal',
    phase: 1,
    enabled: true,
    priceBands: { small: [180, 350], medium: [280, 500], large: [420, 700] },
    materialOptions: ['Timber', 'Aluminium', 'Faux Wood'],
    fabricTiers: ['Standard', 'Premium'],
    motorisable: false,
    icon: 'AlignJustify',
  },
  {
    id: 'plantation-shutters',
    label: 'Plantation Shutters',
    category: 'internal',
    phase: 1,
    enabled: true,
    priceBands: { small: [350, 650], medium: [500, 900], large: [800, 1400] },
    materialOptions: ['Standard Finish', 'Premium Finish', 'Custom Colour'],
    fabricTiers: undefined,
    motorisable: false,
    icon: 'DoorOpen',
  },
  {
    id: 'sheer-curtains',
    label: 'Sheer Curtains',
    category: 'internal',
    phase: 1,
    enabled: true,
    priceBands: { small: [450, 800], medium: [650, 1000], large: [900, 1200] },
    materialOptions: ['Sheer'],
    fabricTiers: ['Standard', 'Premium'],
    motorisable: true,
    icon: 'Wind',
  },
  {
    id: 'double-curtains',
    label: 'Double Curtains',
    category: 'internal',
    phase: 1,
    enabled: true,
    priceBands: { small: [700, 1100], medium: [900, 1400], large: [1200, 1800] },
    materialOptions: ['Sheer + Blockout'],
    fabricTiers: ['Standard', 'Premium'],
    motorisable: true,
    icon: 'Columns2',
  },

  // ── External ──
  {
    id: 'awnings',
    label: 'Awnings',
    category: 'external',
    phase: 1,
    enabled: true,
    priceBands: { small: [400, 900], medium: [700, 1400], large: [1200, 2500] },
    motorisable: true,
    icon: 'Umbrella',
  },
  {
    id: 'alfresco-zip-screens',
    label: 'Alfresco Zip Screens',
    category: 'external',
    phase: 1,
    enabled: true,
    priceBands: { small: [900, 1800], medium: [1500, 3000], large: [2500, 5000] },
    motorisable: true,
    icon: 'LayoutGrid',
  },

  // ── Phase 2 ──
  {
    id: 'external-venetians',
    label: 'External Venetians',
    category: 'external',
    phase: 2,
    enabled: false,
    priceBands: { small: [600, 1200], medium: [1000, 2000], large: [1800, 3500] },
    motorisable: true,
    icon: 'AlignJustify',
  },
  {
    id: 'skylight-blinds',
    label: 'Skylight Blinds',
    category: 'internal',
    phase: 2,
    enabled: false,
    priceBands: { small: [350, 600], medium: [500, 900], large: [700, 1200] },
    motorisable: true,
    icon: 'Sun',
  },
  {
    id: 'folding-arm-awnings',
    label: 'Folding Arm Awnings',
    category: 'external',
    phase: 2,
    enabled: false,
    priceBands: { small: [800, 1500], medium: [1200, 2500], large: [2000, 4500] },
    motorisable: true,
    icon: 'Tent',
  },
  {
    id: 'external-roof-systems',
    label: 'External Roof Systems',
    category: 'external',
    phase: 2,
    enabled: false,
    priceBands: { small: [1500, 3000], medium: [2500, 5000], large: [4000, 8000] },
    motorisable: true,
    icon: 'Home',
  },
];

export const getEnabledProducts = () => PRODUCTS.filter((p) => p.enabled);
export const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);

// ── Upgrade multipliers ──
export const UPGRADE_RULES = {
  premiumFabric: { min: 0.10, max: 0.25 },
  motorisation: { min: 250, max: 900 },
  hardAccess: { min: 0.10, max: 0.20 },
  bayWindow: { min: 0.15, max: 0.30 },
  bulkDiscount: [
    { minWindows: 4, maxWindows: 6, discount: 0.03 },
    { minWindows: 7, maxWindows: 10, discount: 0.05 },
    { minWindows: 11, maxWindows: 999, discount: 0.07 },
  ],
};

// ── Service postcodes (Melbourne metro) ──
export const SERVICE_POSTCODES = [
  // Clayton & Surrounds
  '3168', '3169', '3166', '3167', '3171', '3172', '3170',
  // Glen Waverley
  '3150', '3149',
  // Chadstone
  '3148', '3147', '3125', '3151',
  // Dandenong
  '3175', '3173', '3174', '3177', '3176',
  // Brighton & Bayside
  '3186', '3187', '3188', '3185', '3184', '3183',
  // Inner South
  '3141', '3142', '3144', '3143', '3146', '3145',
  // General Melbourne metro range
  '3000', '3001', '3002', '3003', '3004', '3005', '3006', '3008',
  '3010', '3011', '3012', '3013', '3015', '3016', '3018', '3019', '3020',
  '3021', '3022', '3023', '3024', '3025', '3026', '3027', '3028', '3029', '3030',
  '3031', '3032', '3033', '3034', '3036', '3037', '3038', '3039', '3040',
  '3041', '3042', '3043', '3044', '3046', '3047', '3048', '3049', '3050',
  '3051', '3052', '3053', '3054', '3055', '3056', '3057', '3058', '3059', '3060',
  '3061', '3062', '3064', '3065', '3066', '3067', '3068', '3070', '3071',
  '3072', '3073', '3074', '3075', '3076', '3078', '3079', '3081', '3082',
  '3083', '3084', '3085', '3086', '3087', '3088', '3089', '3090',
  '3091', '3093', '3094', '3095', '3096', '3097',
  '3101', '3102', '3103', '3104', '3105', '3106', '3107', '3108', '3109', '3110',
  '3111', '3113', '3114', '3115', '3116',
  '3121', '3122', '3123', '3124', '3126', '3127', '3128', '3129', '3130',
  '3131', '3132', '3133', '3134', '3135', '3136', '3137', '3138',
  '3140', '3152', '3153', '3154', '3155', '3156',
  '3160', '3161', '3162', '3163', '3164', '3165',
  '3178', '3179', '3180', '3181', '3182',
  '3189', '3190', '3191', '3192', '3193', '3194', '3195', '3196',
  '3197', '3198', '3199', '3200', '3201', '3202', '3204',
];

export const isInServiceArea = (postcode: string) =>
  SERVICE_POSTCODES.includes(postcode.trim());

// ── Room recommendations ──
export const ROOM_PRODUCT_RECOMMENDATIONS: Record<string, string[]> = {
  'Living room': ['sheer-curtains', 'roman-blinds', 'double-curtains'],
  'Bedroom': ['roller-blinds', 'double-roller-blinds', 'plantation-shutters'],
  'Kitchen': ['roller-blinds', 'venetian-blinds'],
  'Bathroom': ['venetian-blinds', 'plantation-shutters', 'roller-blinds'],
  'Dining': ['sheer-curtains', 'roman-blinds'],
  'Study': ['roller-blinds', 'venetian-blinds'],
  'Outdoor alfresco': ['alfresco-zip-screens', 'awnings'],
  'Balcony': ['alfresco-zip-screens', 'awnings'],
  'Patio': ['awnings', 'alfresco-zip-screens'],
  'Shopfront / commercial frontage': ['roller-blinds', 'awnings'],
};

// ── Priority → product mapping ──
export const PRIORITY_PRODUCT_MAP: Record<string, string[]> = {
  'Privacy': ['sheer-curtains', 'venetian-blinds', 'plantation-shutters'],
  'Blockout / sleep': ['roller-blinds', 'double-roller-blinds', 'double-curtains'],
  'Heat reduction': ['roller-blinds', 'alfresco-zip-screens', 'awnings'],
  'Glare reduction': ['roller-blinds', 'venetian-blinds', 'awnings'],
  'Style / aesthetics': ['sheer-curtains', 'roman-blinds', 'double-curtains', 'plantation-shutters'],
  'Easy maintenance': ['roller-blinds', 'venetian-blinds'],
  'Smart automation': ['roller-blinds', 'double-roller-blinds', 'sheer-curtains'],
  'Outdoor weather protection': ['alfresco-zip-screens', 'awnings'],
};

// ── Property & room options ──
export const PROPERTY_TYPES = ['House', 'Unit', 'Apartment', 'Townhouse', 'Commercial', 'Other'] as const;
export const PROJECT_TYPES = ['New build', 'Renovation', 'Existing home', 'Commercial fitout'] as const;
export const WINDOW_COUNTS = ['1', '2–3', '4–6', '7–10', '10+'] as const;

export const ROOM_TYPES = [
  'Living room', 'Bedroom', 'Kitchen', 'Bathroom', 'Dining',
  'Study', 'Outdoor alfresco', 'Balcony', 'Patio',
  'Shopfront / commercial frontage', 'Other',
] as const;

export const MOUNT_TYPES = ['Inside reveal', 'Face fit', 'Not sure'] as const;
export const ACCESS_LEVELS = ['Ground floor easy', 'First floor', 'Double storey', 'Apartment access'] as const;
export const WINDOW_SHAPES = ['Standard window', 'Sliding door', 'Large span', 'Bay window', 'Corner', 'Skylight', 'Other'] as const;

export const PRIORITIES = [
  'Privacy', 'Blockout / sleep', 'Heat reduction', 'Glare reduction',
  'Style / aesthetics', 'Easy maintenance', 'Smart automation', 'Outdoor weather protection',
] as const;

export const TIMELINES = ['ASAP', '1–4 weeks', '1–3 months', 'Researching'] as const;
export const CONTACT_METHODS = ['Phone', 'SMS', 'Email'] as const;
