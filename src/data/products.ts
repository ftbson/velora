export type ProductCategory =
  | "VILLE"
  | "VTC"
  | "VTT"
  | "ACCESSOIRES"
  | "Kleidung"
  | "kinder";

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;         // Ancien prix barré (nullable) - NOUVEAU CHAMP
  priceVerified?: boolean;         // Prix comparatif vérifié (pour affichage barré) - NOUVEAU CHAMP (optionnel avec défaut false)
  // Anciens champs (dépréciés, gardés pour compatibilité pendant la migration)
  oldPrice?: number;               // @deprecated Utiliser compareAtPrice
  discount?: string;               // @deprecated Calculé dynamiquement
  savings?: number;                // @deprecated Calculé dynamiquement
  rating?: number;                 // @deprecated Ne plus utiliser directement
  reviewsCount?: number;           // @deprecated Ne plus utiliser directement
  reviewsVerified?: boolean;       // Avis vérifiés (pour aggregateRating JSON-LD) - NOUVEAU CHAMP (optionnel avec défaut false)
  motorTorque?: string;
  batteryCapacity?: string;
  image: string;
  imageFile?: string;
  badgePromo?: boolean;
  isNew?: boolean;
  isDraft?: boolean;
  colors?: string[];
  description: string;
  details?: { label: string; value: string }[];
  specs?: {
    frame: string;
    brakes: string;
    range: string;
    weight: string;
  };
  // Google Merchant Center attributes
  gtin?: string;
  mpn?: string;
  googleProductCategory?: string;
  productType?: string;
  availability?: "in_stock" | "out_of_stock" | "preorder" | "limited";
  condition?: "new" | "refurbished" | "used";
  stockQuantity?: number;
  additionalImages?: string[];
  // Vêtements / Enfants
  color?: string;
  size?: string;
  gender?: "male" | "female" | "unisex" | "kids";
  ageGroup?: "newborn" | "infant" | "toddler" | "kids" | "adult";
}

const categoryNames: Record<string, string> = {
  VILLE: "City-E-Bikes",
  VTC: "Trekking-E-Bikes",
  VTT: "E-Mountainbikes",
  ACCESSOIRES: "Zubehör",
  VETEMENTS: "Fahrradbekleidung",
  ENFANTS: "Kinderfahrräder",
  Kleidung: "Fahrradbekleidung",
  kinder: "Kinderfahrräder",
};

const subcategoryNames: Record<string, string> = {
  "CITY E-BIKE": "City-E-Bike",
  "LONGTAIL CITY E-BIKE": "Longtail-City-E-Bike",
  "COMPACT CITY E-BIKE": "Kompaktes City-E-Bike",
  "PREMIUM CITY E-BIKE": "Premium-City-E-Bike",
  "CARGO E-BIKE": "Cargo-E-Bike",
  "TREKKING E-BIKE": "Trekking-E-Bike",
  "ALL-ROAD E-BIKE": "Allroad-E-Bike",
  "SUV ALL-ROAD E-BIKE": "SUV-Allroad-E-Bike",
  "SPORT VTC E-BIKE": "Sportliches Trekking-E-Bike",
  "HARDTAIL E-MOUNTAINBIKE": "E-Mountainbike (Hardtail)",
  "FULL-SUSPENSION E-MTB": "E-Mountainbike (Fully)",
  "ENDURO E-MOUNTAINBIKE": "Enduro-E-Mountainbike",
  "EQUIPPED E-MTB HARDTAIL": "Ausgestattetes E-Mountainbike (Hardtail)",
  "ULTRA-LIGHT E-MTB": "Leichtes E-Mountainbike",
  "JUGEND-GRAVELBIKES": "Jugend-Gravelbikes",
  kinderFAHRRÄDER: "Kinderfahrräder",
};

export function getProductCategoryName(category: string): string {
  return categoryNames[category] ?? category;
}

export function getProductSubcategoryName(categoryLabel: string): string {
  return subcategoryNames[categoryLabel] ?? categoryLabel;
}

const bikeProducts: Product[] = [
  // ==========================================
  // KATEGORIE : VILLE (CITY E-BIKES) - 11 Modèles
  // ==========================================
  {
    id: "city-cube-supreme-pro",
    title: "CUBE Supreme Hybrid Pro 625",
    brand: "CUBE",
    category: "VILLE",
    categoryLabel: "CITY E-BIKE",
    price: 2599.0,
    oldPrice: 3299.0,
    discount: "-21 %",
    savings: 700,
    rating: 4.9,
    reviewsCount: 18,
    motorTorque: "75 Nm",
    batteryCapacity: "625 Wh",
    image: "/img/prod/city-cube-supreme-pro.jpg",
    badgePromo: true,
    description:
      "Eleganter Tiefeinsteiger für den städtischen Alltag mit wartungsarmen Riemenantrieb und kraftvollem Bosch-Performance-Line-Motor.",
    specs: {
      frame: "Aluminium Superlite Easy Entry",
      brakes: "Shimano BR-MT410 Hydraulische Scheibenbremsen",
      range: "Bis zu 130 km",
      weight: "24.6 kg",
    },
    // Google Merchant Center attributes
    gtin: "4260478820123",
    mpn: "CUBE-SHP-625-2024",
    googleProductCategory: "3235",
    productType: "E-Bikes > City E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 15,
    additionalImages: [
      "/img/prod/city-cube-supreme-pro-side.jpg",
      "/img/prod/city-cube-supreme-pro-detail.jpg"
    ],
  },
  {
    id: "city-o2feel-iswan-8",
    title: "O2FEEL iSwan City Boost 8.1 - 540",
    brand: "O2FEEL",
    category: "VILLE",
    categoryLabel: "CITY E-BIKE",
    price: 2499.0,
    oldPrice: 3999.0,
    discount: "-38 %",
    savings: 1500,
    rating: 5.0,
    reviewsCount: 12,
    motorTorque: "60 Nm",
    batteryCapacity: "540 Wh",
    image: "/img/prod/city-o2feel-iswan-8.jpg",
    badgePromo: true,
    description:
      "Französisches Design trifft auf Shimano-Technologie. Sehr geschmeidiges Fahrgefühl für stilvolle Stadtfahrten.",
    specs: {
      frame: "Aluminium 6061 T6 Hydroformed",
      brakes: "Shimano MT200 Hydraulisch",
      range: "Bis zu 120 km",
      weight: "22.8 kg",
    },
    // Google Merchant Center attributes
    gtin: "3700635100123",
    mpn: "O2F-ISWAN-8-540",
    googleProductCategory: "3235",
    productType: "E-Bikes > City E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 8,
    additionalImages: [
      "/img/prod/city-o2feel-iswan-8-side.jpg",
      "/img/prod/city-o2feel-iswan-8-detail.jpg"
    ],
  },
  {
    id: "city-granville-excellence",
    title: "GRANVILLE E-Excellence ENVIOLO 625",
    brand: "GRANVILLE",
    category: "VILLE",
    categoryLabel: "CITY E-BIKE",
    price: 2349.0,
    oldPrice: 4099.0,
    discount: "-43 %",
    savings: 1750,
    rating: 4.8,
    reviewsCount: 9,
    motorTorque: "65 Nm",
    batteryCapacity: "625 Wh",
    image: "/img/prod/city-granville-excellence.jpg",
    badgePromo: true,
    description:
      "Luxuriöses City-E-Bike mit stufenloser Enviolo-Schaltung für nahtloses Schalten an jeder Ampel.",
    specs: {
      frame: "Granville Alloy Premium Wave",
      brakes: "Shimano MT200 160mm",
      range: "Bis zu 140 km",
      weight: "25.1 kg",
    },
    // Google Merchant Center attributes
    gtin: "3663215001234",
    mpn: "GRV-EXCEL-ENV-625",
    googleProductCategory: "3235",
    productType: "E-Bikes > City E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 5,
    additionalImages: [
      "/img/prod/city-granville-excellence-side.jpg",
      "/img/prod/city-granville-excellence-detail.jpg"
    ],
  },
  {
    id: "city-benno-boost-10d",
    title: "BENNO BIKES Boost 10D EVO 5",
    brand: "BENNO BIKES",
    category: "VILLE",
    categoryLabel: "LONGTAIL CITY E-BIKE",
    price: 2999.0,
    oldPrice: 5099.0,
    discount: "-41 %",
    savings: 2100,
    rating: 5.0,
    reviewsCount: 24,
    motorTorque: "65 Nm",
    batteryCapacity: "500 Wh",
    image: "/img/prod/city-benno-boost-10d.jpg",
    badgePromo: true,
    description:
      "Kompaktes Utility-E-Bike zum mühelosen Transport von Einkauf, Kinckern oder schweren Lasten mitten in der Stadt.",
    specs: {
      frame: "6061 Aluminum Alloy Frame with Front Tray Mounts",
      brakes: "Magura MT30 4-Piston Hydraulic Disc",
      range: "Bis zu 100 km",
      weight: "26.0 kg",
    },
    // Google Merchant Center attributes
    gtin: "0810154020123",
    mpn: "BENNO-BST-10D-EVO5",
    googleProductCategory: "3235",
    productType: "E-Bikes > Cargo E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 3,
    additionalImages: [
      "/img/prod/city-benno-boost-10d-side.jpg",
      "/img/prod/city-benno-boost-10d-detail.jpg"
    ],
  },

  {
    id: "city-uto-ex-eovolt",
    title: "UTO EX EVOALT Evening Origins",
    brand: "UTO / EVOALT",
    category: "VILLE",
    categoryLabel: "COMPACT CITY E-BIKE",
    price: 2199.0,
    rating: 4.6,
    reviewsCount: 7,
    motorTorque: "40 Nm",
    batteryCapacity: "378 Wh",
    image: "/img/prod/city-uto-evening.jpg",
    badgePromo: false,
    description:
      "Kompaktes 24-Zoll City-E-Bike für agile Wendigkeit im dichten Stadtverkehr und einfache Lagerung.",
    specs: {
      frame: "Aluminium 6061 Compact",
      brakes: "Nutt Hydraulische Disc",
      range: "Bis zu 70 km",
      weight: "19.8 kg",
    },
    // Google Merchant Center attributes
    gtin: "6974567890123",
    mpn: "UTO-EX-EVE-24",
    googleProductCategory: "3235",
    productType: "E-Bikes > Compact City E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 12,
    additionalImages: [
      "/img/prod/city-uto-evening-side.jpg",
      "/img/prod/city-uto-evening-detail.jpg"
    ],
  },
  {
    id: "city-gitane-glife-2",
    title: "GITANE G-Life Compact 2",
    brand: "GITANE",
    category: "VILLE",
    categoryLabel: "COMPACT CITY E-BIKE",
    price: 2599.0,
    rating: 4.8,
    reviewsCount: 11,
    motorTorque: "40 Nm",
    batteryCapacity: "482 Wh",
    image: "/img/prod/city-gitane-glife-2.jpg",
    badgePromo: false,
    description:
      "Stadtrad mit robustem Front- und Heckgepäckträger für schnelles Be- und Entladen im Alltag.",
    specs: {
      frame: "Aluminium 6061 T6 Compact City",
      brakes: "Shimano MT200 160mm",
      range: "Bis zu 85 km",
      weight: "21.2 kg",
    },
    // Google Merchant Center attributes
    gtin: "3663215005678",
    mpn: "GIT-GLIFE-CMP2",
    googleProductCategory: "3235",
    productType: "E-Bikes > Compact City E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 10,
    additionalImages: [
      "/img/prod/city-gitane-glife-2-side.jpg",
      "/img/prod/city-gitane-glife-2-detail.jpg"
    ],
  },

  {
    id: "city-orbea-diem-30",
    title: "ORBEA Diem 30 - 540Wh",
    brand: "ORBEA",
    category: "VILLE",
    categoryLabel: "PREMIUM CITY E-BIKE",
    price: 3799.0,
    rating: 5.0,
    reviewsCount: 6,
    motorTorque: "85 Nm",
    batteryCapacity: "540 Wh",
    image: "/img/prod/city-orbea-diem-30.jpg",
    badgePromo: false,
    isNew: true,
    description:
      "Ultra-modernes Design mit nahtlos integrierten Scheinwerfern und bärenstarkem Shimano EP6 Motor.",
    specs: {
      frame: "Orbea Diem Hydroformed Alloy Internal Cable Routing",
      brakes: "Shimano Cues U8000 Hydraulic Disc",
      range: "Bis zu 120 km",
      weight: "21.5 kg",
    },
    // Google Merchant Center attributes
    gtin: "8435415678901",
    mpn: "ORB-DIEM-30-540",
    googleProductCategory: "3235",
    productType: "E-Bikes > Premium City E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 7,
    additionalImages: [
      "/img/prod/city-orbea-diem-30-side.jpg",
      "/img/prod/city-orbea-diem-30-detail.jpg"
    ],
  },
  {
    id: "city-cube-cargo-hybrid",
    title: "CUBE Cargo Hybrid Dual 1000",
    brand: "CUBE",
    category: "VILLE",
    categoryLabel: "CARGO E-BIKE",
    price: 3999.0,
    oldPrice: 6498.99,
    discount: "-38 %",
    savings: 2500,
    rating: 4.9,
    reviewsCount: 19,
    motorTorque: "85 Nm",
    batteryCapacity: "1000 Wh",
    image: "/img/prod/city-cube-cargo-hybrid.jpg",
    badgePromo: true,
    description:
      "Das ultimative Lastenvelo mit Doppelakku für Familien und urbane Logistik ohne Auto.",
    specs: {
      frame: "High Performance Aluminium Cargo Box",
      brakes: "Magura CMo Hydraulic Disc 4-Piston",
      range: "Bis zu 180 km",
      weight: "48.5 kg",
    },
    // Google Merchant Center attributes
    gtin: "4260478820456",
    mpn: "CUBE-CRG-DUAL-1000",
    googleProductCategory: "3235",
    productType: "E-Bikes > Cargo E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 4,
    additionalImages: [
      "/img/prod/city-cube-cargo-hybrid-side.jpg",
      "/img/prod/city-cube-cargo-hybrid-detail.jpg"
    ],
  },

  // ==========================================
  // KATEGORIE : VTC (TREKKING / ALL-WAY) - 11 Modèles
  // ==========================================
  {
    id: "vtc-cube-kathmandu-one-800",
    title: "CUBE Kathmandu Hybrid One 800",
    brand: "CUBE",
    category: "VTC",
    categoryLabel: "TREKKING E-BIKE",
    price: 3359.0,
    rating: 5.0,
    reviewsCount: 29,
    motorTorque: "85 Nm",
    batteryCapacity: "800 Wh",
    image: "/img/prod/vtc-cube-kathmandu-800.jpg",
    badgePromo: false,
    isNew: true,
    description:
      "Der Massstab für Trekking-E-Bikes: Ausgestattet mit der neuesten Bosch 800Wh Batterie für endlose Touren.",
    specs: {
      frame: "Aluminium Superlite Gravity Casting Technology",
      brakes: "Shimano BR-MT200 Hydraulisch",
      range: "Bis zu 175 km",
      weight: "26.8 kg",
    },
    // Google Merchant Center attributes
    gtin: "4260478820789",
    mpn: "CUBE-KTM-ONE-800",
    googleProductCategory: "3235",
    productType: "E-Bikes > Trekking E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 12,
    additionalImages: [
      "/img/prod/vtc-cube-kathmandu-800-side.jpg",
      "/img/prod/vtc-cube-kathmandu-800-detail.jpg"
    ],
  },
  {
    id: "vtc-cube-nuride-perf-720",
    title: "CUBE Nuride Hybrid Performance 720",
    brand: "CUBE",
    category: "VTC",
    categoryLabel: "ALL-ROAD E-BIKE",
    price: 2899.0,
    oldPrice: 3499.0,
    discount: "-17 %",
    savings: 600,
    rating: 4.9,
    reviewsCount: 21,
    motorTorque: "75 Nm",
    batteryCapacity: "720 Wh",
    image: "/img/prod/vtc-cube-nuride-720.jpg",
    badgePromo: true,
    description:
      "Kombiniert den Komfort eines Tiefeinsteigers mit der Geländegängigkeit eines 29-Zoll-Mountainbikes.",
    specs: {
      frame: "Aluminium Superlite Agile Ride Geometry",
      brakes: "Shimano BR-MT200 (180/180)",
      range: "Bis zu 150 km",
      weight: "24.5 kg",
    },
    // Google Merchant Center attributes
    gtin: "4260478820890",
    mpn: "CUBE-NUR-PERF-720",
    googleProductCategory: "3235",
    productType: "E-Bikes > All-Road E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 8,
    additionalImages: [
      "/img/prod/vtc-cube-nuride-720-side.jpg",
      "/img/prod/vtc-cube-nuride-720-detail.jpg"
    ],
  },

  {
    id: "vtc-orbea-kemen-suv-30",
    title: "ORBEA Kemen SUV 30 - 540Wh",
    brand: "ORBEA",
    category: "VTC",
    categoryLabel: "SUV ALL-ROAD E-BIKE",
    price: 3499.0,
    rating: 5.0,
    reviewsCount: 17,
    motorTorque: "85 Nm",
    batteryCapacity: "540 Wh",
    image: "/img/prod/vtc-orbea-kemen-suv.jpg",
    badgePromo: false,
    isNew: true,
    description:
      "Das SUV unter den E-Bikes. Grobe Stollenreifen und 85Nm Shimano EP8 Motor für jedes Schweizer Terrain.",
    specs: {
      frame: "Orbea Kemen Mid-Pitch Hydroformed Alloy",
      brakes: "Magura MT30 Hydraulic Disc",
      range: "Bis zu 130 km",
      weight: "23.4 kg",
    },
    // Google Merchant Center attributes
    gtin: "8435415678912",
    mpn: "ORB-KEM-SUV-30-540",
    googleProductCategory: "3235",
    productType: "E-Bikes > SUV All-Road E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 6,
    additionalImages: [
      "/img/prod/vtc-orbea-kemen-suv-side.jpg",
      "/img/prod/vtc-orbea-kemen-suv-detail.jpg"
    ],
  },

  {
    id: "vtc-cube-touring-hybrid-one",
    title: "CUBE Touring Hybrid ONE 600",
    brand: "CUBE",
    category: "VTC",
    categoryLabel: "TREKKING E-BIKE",
    price: 2699.0,
    rating: 4.8,
    reviewsCount: 33,
    motorTorque: "75 Nm",
    batteryCapacity: "600 Wh",
    image: "/img/prod/vtc-cube-touring-one.jpg",
    badgePromo: false,
    description:
      "Der bewährte Dauerbrenner von CUBE mit integriertem Gepäckträger und Schutzblechen ab Werk.",
    specs: {
      frame: "Aluminium Superlite Efficient Comfort Geometry",
      brakes: "Shimano BR-MT200",
      range: "Bis zu 130 km",
      weight: "25.4 kg",
    },
    // Google Merchant Center attributes
    gtin: "4260478820901",
    mpn: "CUBE-TRH-ONE-600",
    googleProductCategory: "3235",
    productType: "E-Bikes > Trekking E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 14,
    additionalImages: [
      "/img/prod/vtc-cube-touring-one-side.jpg",
      "/img/prod/vtc-cube-touring-one-detail.jpg"
    ],
  },

  {
    id: "vtc-mondraker-prime-x",
    title: "MONDRAKER Prime X 625",
    brand: "MONDRAKER",
    category: "VTC",
    categoryLabel: "SPORT VTC E-BIKE",
    price: 3599.0,
    oldPrice: 4299.0,
    discount: "-16 %",
    savings: 700,
    rating: 5.0,
    reviewsCount: 11,
    motorTorque: "85 Nm",
    batteryCapacity: "625 Wh",
    image: "/img/prod/vtc-mondraker-primex.jpg",
    badgePromo: true,
    description:
      "Sportlich-aggressives VTC mit Mountainbike-Genen und Forward Geometry für maximale Kontrolle.",
    specs: {
      frame: "Prime X 6061 Xtralite Alloy Forward Geometry",
      brakes: "SRAM Level T 200/180mm",
      range: "Bis zu 135 km",
      weight: "22.6 kg",
    },
    // Google Merchant Center attributes
    gtin: "8435400123456",
    mpn: "MON-PRX-625",
    googleProductCategory: "3235",
    productType: "E-Bikes > Sport VTC E-Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 5,
    additionalImages: [
      "/img/prod/vtc-mondraker-primex-side.jpg",
      "/img/prod/vtc-mondraker-primex-detail.jpg"
    ],
  },

  // ==========================================
  // KATEGORIE : VTT (E-MOUNTAINBIKES) - 10 Modèles
  // ==========================================
  {
    id: "vtt-cube-reaction-hybrid-pro-800",
    title: "CUBE Reaction Hybrid Pro 800",
    brand: "CUBE",
    category: "VTT",
    categoryLabel: "HARDTAIL E-MOUNTAINBIKE",
    price: 3059.1,
    oldPrice: 3999.0,
    discount: "-23 %",
    savings: 940,
    rating: 5.0,
    reviewsCount: 42,
    motorTorque: "85 Nm",
    batteryCapacity: "800 Wh",
    image: "/img/prod/vtt-cube-reaction-800.jpg",
    badgePromo: true,
    description:
      "Das legendäre E-Hardtail mit dem neuen Bosch Smart System und riesigem 800Wh Akku für lange Alpentouren.",
    specs: {
      frame: "Aluminium Superlite Advanced Hydroforming 29er",
      brakes: "Shimano BR-MT200 Hydraulic Disc",
      range: "Bis zu 160 km",
      weight: "23.9 kg",
    },
    // Google Merchant Center attributes
    gtin: "4260478820124",
    mpn: "CUBE-REA-PRO-800",
    googleProductCategory: "3235",
    productType: "E-Bikes > Hardtail E-MTBs",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 18,
    additionalImages: [
      "/img/prod/vtt-cube-reaction-800-side.jpg",
      "/img/prod/vtt-cube-reaction-800-detail.jpg"
    ],
  },
  {
    id: "vtt-cube-stereo-one44-at-800",
    title: "CUBE Stereo Hybrid ONE44 HPC AT 800",
    brand: "CUBE",
    category: "VTT",
    categoryLabel: "FULL-SUSPENSION E-MTB",
    price: 5999.0,
    rating: 5.0,
    reviewsCount: 19,
    motorTorque: "85 Nm",
    batteryCapacity: "800 Wh",
    image: "/img/prod/vtt-cube-stereo-one44.jpg",
    badgePromo: false,
    isNew: true,
    description:
      "High-End All-Mountain Carbon E-MTB mit Fox Factory Fahrwerk und drahtloser SRAM AXS Schaltung.",
    specs: {
      frame: "C:62 Monocoque Carbon Front Triangle, 6061 Alloy Rear",
      brakes: "Magura MT7 Hydraulic Disc (203/203)",
      range: "Bis zu 140 km (Trail Mode)",
      weight: "22.8 kg",
    },
    // Google Merchant Center attributes
    gtin: "4260478820125",
    mpn: "CUBE-STE-ONE44-AT-800",
    googleProductCategory: "3235",
    productType: "E-Bikes > Full-Suspension E-MTBs",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 3,
    additionalImages: [
      "/img/prod/vtt-cube-stereo-one44-side.jpg",
      "/img/prod/vtt-cube-stereo-one44-detail.jpg"
    ],
  },
  {
    id: "vtt-mondraker-scree-s-600",
    title: "MONDRAKER Scree S 600Wh",
    brand: "MONDRAKER",
    category: "VTT",
    categoryLabel: "FULL-SUSPENSION E-MTB",
    price: 3999.0,
    oldPrice: 4999.0,
    discount: "-20 %",
    savings: 1000,
    rating: 4.9,
    reviewsCount: 15,
    motorTorque: "120 Nm",
    batteryCapacity: "600 Wh",
    image: "/img/prod/vtt-mondraker-scree.jpg",
    badgePromo: true,
    description:
      "Brutale Power mit unglaublichen 120Nm Drehmoment für steilste Uphill-Umsätze im alpinen Gelände.",
    specs: {
      frame: "Scree 6061 Alloy Zero Suspension System 150mm",
      brakes: "SRAM DB8 4-Piston Hydraulic",
      range: "Bis zu 110 km",
      weight: "24.1 kg",
    },
    // Google Merchant Center attributes
    gtin: "8435400123457",
    mpn: "MON-SCR-S-600",
    googleProductCategory: "3235",
    productType: "E-Bikes > Full-Suspension E-MTBs",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 4,
    additionalImages: [
      "/img/prod/vtt-mondraker-scree-side.jpg",
      "/img/prod/vtt-mondraker-scree-detail.jpg"
    ],
  },

  {
    id: "vtt-rock-machine-vyory-e90",
    title: "ROCK MACHINE Vyory E90-29",
    brand: "ROCK MACHINE",
    category: "VTT",
    categoryLabel: "ENDURO E-MOUNTAINBIKE",
    price: 2999.0,
    oldPrice: 4400.0,
    discount: "-32 %",
    savings: 1401,
    rating: 4.7,
    reviewsCount: 12,
    motorTorque: "85 Nm",
    batteryCapacity: "725 Wh",
    image: "/img/prod/vtt-rock-machine-vyory.jpg",
    badgePromo: true,
    description:
      "Enduro-E-MTB mit RockShox ZEB Gabel und massiven 170mm Federweg für anspruchsvolle Schweizer Downhills.",
    specs: {
      frame: "Alu 6061 T6 Multibutted Enduro Advanced",
      brakes: "Clarks M4 4-Piston 203/203mm",
      range: "Bis zu 130 km",
      weight: "25.2 kg",
    },
    // Google Merchant Center attributes
    gtin: "8594123456789",
    mpn: "RM-VYR-E90-29",
    googleProductCategory: "3235",
    productType: "E-Bikes > Enduro E-MTBs",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 6,
    additionalImages: [
      "/img/prod/vtt-rock-machine-vyory-side.jpg",
      "/img/prod/vtt-rock-machine-vyory-detail.jpg"
    ],
  },
  {
    id: "vtt-gitane-g-one-black-forest",
    title: "GITANE G-One Black Forest FS2",
    brand: "GITANE",
    category: "VTT",
    categoryLabel: "FULL-SUSPENSION E-MTB",
    price: 2999.0,
    oldPrice: 4899.0,
    discount: "-39 %",
    savings: 1900,
    rating: 4.8,
    reviewsCount: 7,
    motorTorque: "85 Nm",
    batteryCapacity: "630 Wh",
    image: "/img/prod/vtt-gitane-black-forest.jpg",
    badgePromo: true,
    description:
      "Ausgewogenes Trail-Bike mit Shimano EP8 Motor und blockierbarem Luftfahrwerk.",
    specs: {
      frame: "Aluminium 6061 FS 140mm",
      brakes: "Shimano MT420 4-Kolben",
      range: "Bis zu 125 km",
      weight: "24.0 kg",
    },
    // Google Merchant Center attributes
    gtin: "3663215009876",
    mpn: "GIT-GONE-BLK-FS2",
    googleProductCategory: "3235",
    productType: "E-Bikes > Full-Suspension E-MTBs",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 8,
    additionalImages: [
      "/img/prod/vtt-gitane-black-forest-side.jpg",
      "/img/prod/vtt-gitane-black-forest-detail.jpg"
    ],
  },
  {
    id: "vtt-focus-aventura-69",
    title: "FOCUS Aventura² 6.9 Small",
    brand: "FOCUS",
    category: "VTT",
    categoryLabel: "EQUIPPED E-MTB HARDTAIL",
    price: 3059.1,
    oldPrice: 3999.0,
    discount: "-20 %",
    savings: 800,
    rating: 4.9,
    reviewsCount: 16,
    motorTorque: "85 Nm",
    batteryCapacity: "750 Wh",
    image: "/img/prod/vtt-focus-aventura.jpg",
    badgePromo: true,
    description:
      "Crossover E-MTB mit Schutzblechen und Lichtset: Verbindet E-MTB-Leistung mit voll Alltagstauglichkeit.",
    specs: {
      frame: "7005 Aluminium 148x12 mm Thru-Axle",
      brakes: "Shimano BR-MT520 4-Piston",
      range: "Bis zu 150 km",
      weight: "25.8 kg",
    },
    // Google Merchant Center attributes
    gtin: "4260478820126",
    mpn: "FOC-AVT-69-SM",
    googleProductCategory: "3235",
    productType: "E-Bikes > Equipped E-MTB Hardtails",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 10,
    additionalImages: [
      "/img/prod/vtt-focus-aventura-side.jpg",
      "/img/prod/vtt-focus-aventura-detail.jpg"
    ],
  },

  {
    id: "vtt-cube-ams-hybrid-one44-pro",
    title: "CUBE AMS Hybrid ONE44 C:62 Pro 400X",
    brand: "CUBE",
    category: "VTT",
    categoryLabel: "ULTRA-LIGHT E-MTB",
    price: 4399.0,
    rating: 5.0,
    reviewsCount: 14,
    motorTorque: "55 Nm",
    batteryCapacity: "400 Wh",
    image: "/img/prod/vtt-cube-ams-hybrid.jpg",
    badgePromo: false,
    isNew: true,
    description:
      "Ultra-leichtes E-Mountainbike mit Bosch SX Motor. Fühlt sich auf dem Trail an wie ein Bio-Bike mit Rückenwind.",
    specs: {
      frame: "C:62 Monocoque Carbon Advanced Twin Mold",
      brakes: "Magura MT Trail Sport (180/180)",
      range: "Bis zu 90 km",
      weight: "16.2 kg",
    },
    // Google Merchant Center attributes
    gtin: "4260478820127",
    mpn: "CUBE-AMS-ONE44-400X",
    googleProductCategory: "3235",
    productType: "E-Bikes > Ultra-Light E-MTBs",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 4,
    additionalImages: [
      "/img/prod/vtt-cube-ams-hybrid-side.jpg",
      "/img/prod/vtt-cube-ams-hybrid-detail.jpg"
    ],
  },
  {
    id: "vtt-mondraker-neat-r-carbon",
    title: "MONDRAKER Neat R Carbon TQ-HPR50",
    brand: "MONDRAKER",
    category: "VTT",
    categoryLabel: "ULTRA-LIGHT E-MTB",
    price: 7999.0,
    oldPrice: 11699.0,
    discount: "-31 %",
    savings: 3700,
    rating: 5.0,
    reviewsCount: 5,
    motorTorque: "50 Nm",
    batteryCapacity: "360 Wh",
    image: "/img/prod/vtt-mondraker-neat.jpg",
    badgePromo: true,
    isNew: true,
    description:
      "High-End Carbon Enduro mit geräuschlosem TQ HPR50 Motor für das natürlichste Fahrerlebnis der Welt.",
    specs: {
      frame: "Stealth Air Full Carbon Zero Suspension 150mm",
      brakes: "SRAM Code R 4-Piston 200/200",
      range: "Bis zu 80 km",
      weight: "17.9 kg",
    },
    // Google Merchant Center attributes
    gtin: "8435400123458",
    mpn: "MON-NEAT-R-CARBON",
    googleProductCategory: "3235",
    productType: "E-Bikes > Ultra-Light E-MTBs",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 2,
    additionalImages: [
      "/img/prod/vtt-mondraker-neat-side.jpg",
      "/img/prod/vtt-mondraker-neat-detail.jpg"
    ],
  },
];

const additionalProducts: Product[] = [
  {
    id: "acid-beleuchtungsset-pro-30",
    title: "ACID Beleuchtungsset PRO 30",
    brand: "ACID",
    category: "ACCESSOIRES",
    categoryLabel: "BELEUCHTUNG",
    price: 33.99,
    oldPrice: 39.95,
    discount: "-15 %",
    savings: 5.96,
    image: "/img/prod/acid-beleuchtungsset-pro-30.webp",
    imageFile: "/img/prod/acid-beleuchtungsset-pro-30.webp",
    badgePromo: true,
    isDraft: false,
    description:
      "Beleuchtungsset mit einer PRO-30-Frontleuchte und einem Rücklicht. Beide Leuchten lassen sich per Micro-USB aufladen.",
    details: [
      { label: "Lieferumfang", value: "Frontleuchte PRO 30 und Rücklicht" },
      { label: "Ladeanschluss", value: "Micro-USB" },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820128",
    mpn: "ACID-PRO-30-SET",
    googleProductCategory: "10404",
    productType: "Accessories > Lighting",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 45,
    additionalImages: [
      "/img/prod/acid-beleuchtungsset-pro-30-detail.webp"
    ],
  },
  {
    id: "cube-mtb-trikot-razzle-dazzle",
    title: "Cube MTB Trikot Razzle Dazzle kurzarm black´n´white",
    brand: "CUBE",
    category: "Kleidung",
    categoryLabel: "TRIKOTS",
    price: 34.9,
    oldPrice: 44.9,
    discount: "-22 %",
    savings: 10,
    image: "/img/prod/cube-mtb-trikot-razzle-dazzle-kurzarm-black-n-white.webp",
    imageFile:
      "/img/prod/cube-mtb-trikot-razzle-dazzle-kurzarm-black-n-white.webp",
    badgePromo: true,
    isDraft: false,
    description:
      "Kurzärmeliges MTB-Trikot von CUBE. Das leichte Trikot bietet Bewegungsfreiheit und verfügt über eine Liftpasstasche sowie eine Aufhängeschlaufe zum Trocknen.",
    details: [
      { label: "Ausführung", value: "Kurzarm" },
      { label: "Tasche", value: "Liftpasstasche" },
      {
        label: "Weitere Merkmale",
        value: "Neck-Brace-kompatibel, Aufhängeschlaufe zum Trocknen",
      },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820129",
    mpn: "CUBE-MTB-RAZZ-S",
    googleProductCategory: "1604",
    productType: "Clothing > Cycling Jerseys",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 35,
    additionalImages: [
      "/img/prod/cube-mtb-trikot-razzle-dazzle-back.webp"
    ],
    color: "black/white",
    size: "S",
    gender: "unisex",
    ageGroup: "adult",
  },
  {
    id: "acid-flaschenhalter-hpp",
    title: "ACID Flaschenhalter HPP matt sand´n´glossy black",
    brand: "ACID",
    category: "ACCESSOIRES",
    categoryLabel: "FLASCHENHALTER",
    price: 7.9,
    image: "/img/prod/acid-flaschenhalter-hpp-matt-sand-n-glossy-black.webp",
    imageFile:
      "/img/prod/acid-flaschenhalter-hpp-matt-sand-n-glossy-black.webp",
    isDraft: false,
    description:
      "Flaschenhalter von ACID in mattem Sand und glänzendem Schwarz. Die Konstruktion hält die Flasche sicher und erleichtert das Herausnehmen.",
    details: [
      { label: "Farbe", value: "Matt sand´n´glossy black" },
      {
        label: "Merkmal",
        value: "Sicherer Halt und einfaches Herausnehmen der Flasche",
      },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820130",
    mpn: "ACID-FHH-SAND",
    googleProductCategory: "10404",
    productType: "Accessories > Bottle Cages",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 80,
    additionalImages: [],
  },
  {
    id: "rfr-fahrradcomputer-cmpt-blue",
    title: "RFR Fahrradcomputer CMPT blue",
    brand: "RFR",
    category: "ACCESSOIRES",
    categoryLabel: "FAHRRADCOMPUTER",
    price: 8.9,
    image: "/img/prod/rfr-fahrradcomputer-cmpt-blue.webp",
    imageFile: "/img/prod/rfr-fahrradcomputer-cmpt-blue.webp",
    isDraft: false,
    description:
      "Kabelgebundener Fahrradcomputer mit 12 Funktionen. Das Display ist beleuchtet; der Computer schaltet sich automatisch ein und aus.",
    details: [
      { label: "Verbindung", value: "Kabelgebunden" },
      { label: "Funktionen", value: "12" },
      {
        label: "Display",
        value: "Beleuchtet, automatische Ein- und Ausschaltung",
      },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820131",
    mpn: "RFR-CMPT-BLU",
    googleProductCategory: "10404",
    productType: "Accessories > Bike Computers",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 60,
    additionalImages: [],
  },
  {
    id: "cube-acid-200-lightolive-orange-2027",
    title: "Cube Acid 200 lightolive´n´orange (2027)",
    brand: "Cube",
    category: "kinder",
    categoryLabel: "kinderFAHRRÄDER",
    price: 329,
    image: "/img/prod/cube-acid-200-lightolive-orange-2027.webp",
    imageFile: "/img/prod/cube-acid-200-lightolive-orange-2027.webp",
    isDraft: false,
    description:
      "20-Zoll-kinderfahrrad von Cube mit Shimano-Kettenschaltung mit 7 Gängen und kindgerecht abgestimmten V-Bremshebeln.",
    details: [
      { label: "Laufradgrösse", value: "20 Zoll" },
      { label: "Schaltung", value: "Shimano, 7 Gänge" },
      { label: "Bremsen", value: "V-Bremsen" },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820132",
    mpn: "CUBE-ACID-200-LO",
    googleProductCategory: "3235",
    productType: "Bikes > Kids Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 12,
    additionalImages: [
      "/img/prod/cube-acid-200-side.webp"
    ],
    ageGroup: "kids",
  },
  {
    id: "academy-grade-5-24-blue-2027",
    title: 'ACADEMY Grade 5 24" Blue (2027)',
    brand: "ACADEMY",
    category: "kinder",
    categoryLabel: "kinderFAHRRÄDER",
    price: 549.99,
    image: "/img/prod/academy-grade-5-24-blue-2027.webp",
    imageFile: "/img/prod/academy-grade-5-24-blue-2027.webp",
    isDraft: false,
    description:
      "24-Zoll-kinderfahrrad von ACADEMY mit Shimano-Claris-Schaltung mit 8 Gängen und V-Bremsen.",
    details: [
      { label: "Laufradgrösse", value: "24 Zoll" },
      { label: "Schaltung", value: "Shimano Claris, 8 Gänge" },
      { label: "Bremsen", value: "V-Bremsen" },
    ],
    // Google Merchant Center attributes
    gtin: "8594123456790",
    mpn: "ACA-GR5-24-BLU",
    googleProductCategory: "3235",
    productType: "Bikes > Kids Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 8,
    additionalImages: [
      "/img/prod/academy-grade-5-24-side.webp"
    ],
    ageGroup: "kids",
  },
  {
    id: "abus-bordo-big-6000k-120",
    title: "ABUS Bordo Big 6000K/120 Faltschloss + Halter SH schwarz",
    brand: "ABUS",
    category: "ACCESSOIRES",
    categoryLabel: "FAHRRADSCHLÖSSER",
    price: 107.9,
    image: "/img/prod/abus-bordo-big-6000k-120-faltschloss-schwarz.webp",
    imageFile: "/img/prod/abus-bordo-big-6000k-120-faltschloss-schwarz.webp",
    isDraft: false,
    description:
      "Faltschloss mit Schlüssel und Halter. Sechs 5-mm-Stahlstäbe sind mit Spezialnieten verbunden und lassen sich kompakt zusammenfalten.",
    details: [
      { label: "Schlosstyp", value: "Faltschloss" },
      { label: "Stäbe", value: "6 faltbare Stahlstäbe, 5 mm" },
      { label: "Verschluss", value: "Schlüssel" },
    ],
    // Google Merchant Center attributes
    gtin: "4003318765432",
    mpn: "ABUS-BORDO-6000K",
    googleProductCategory: "10404",
    productType: "Accessories > Bike Locks",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 25,
    additionalImages: [
      "/img/prod/abus-bordo-big-6000k-folded.webp"
    ],
  },
  {
    id: "camelbak-hawg-20-3l-rucksack-asphalt",
    title: "Camelbak HAWG 20 3L Rucksack Asphalt",
    brand: "CamelBak",
    category: "ACCESSOIRES",
    categoryLabel: "RUCKSÄCKE",
    price: 129.99,
    image: "/img/prod/camelbak-hawg-20-3l-rucksack-asphalt.webp",
    imageFile: "/img/prod/camelbak-hawg-20-3l-rucksack-asphalt.webp",
    isDraft: false,
    description:
      "Bike-Rucksack für lange Touren mit einem 3-Liter-Crux-Trinkreservoir und zusätzlicher Kapazität für ein weiteres Reservoir.",
    details: [
      { label: "Trinkreservoir", value: "Crux, 3 Liter" },
      {
        label: "Zusätzliche Kapazität",
        value: "Platz für ein weiteres Reservoir",
      },
      { label: "Einsatz", value: "Lange Touren und Trails" },
    ],
    // Google Merchant Center attributes
    gtin: "0886275123456",
    mpn: "CAM-HAWG-20-3L",
    googleProductCategory: "10404",
    productType: "Accessories > Hydration Packs",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 15,
    additionalImages: [
      "/img/prod/camelbak-hawg-20-side.webp"
    ],
  },
  {
    id: "sigma-aura-30-frontlicht",
    title: "Sigma Aura 30 Frontlicht",
    brand: "SIGMA",
    category: "ACCESSOIRES",
    categoryLabel: "BELEUCHTUNG",
    price: 15.9,
    image: "/img/prod/sigma-aura-30-frontlicht.webp",
    imageFile: "/img/prod/sigma-aura-30-frontlicht.webp",
    isDraft: false,
    description:
      "Batteriebetriebenes Frontlicht mit 30 Lux, 40 Metern Leuchtweite und StVZO-Zulassung. Seitliche Leuchtelemente verbessern die Sichtbarkeit.",
    details: [
      { label: "Leuchtstärke", value: "30 Lux" },
      { label: "Leuchtweite", value: "40 m" },
      { label: "Zulassung", value: "StVZO" },
    ],
    // Google Merchant Center attributes
    gtin: "4004072310123",
    mpn: "SIG-AURA-30",
    googleProductCategory: "10404",
    productType: "Accessories > Bike Lights",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 10,
    additionalImages: [],
  },
  {
    id: "cube-flaschenhalter-hpp-black",
    title: "CUBE Flaschenhalter HPP matt black´n´glossy black",
    brand: "CUBE",
    category: "ACCESSOIRES",
    categoryLabel: "FLASCHENHALTER",
    price: 16.95,
    image: "/img/prod/cube-flaschenhalter-hpp-matt-black-n-glossy-black.webp",
    imageFile:
      "/img/prod/cube-flaschenhalter-hpp-matt-black-n-glossy-black.webp",
    isDraft: false,
    description:
      "CUBE-Flaschenhalter in mattem und glänzendem Schwarz. Er hält die Flasche sicher und ermöglicht ein einfaches Herausnehmen.",
    details: [
      { label: "Farbe", value: "Matt black´n´glossy black" },
      { label: "Merkmal", value: "Sicherer Halt und einfaches Herausnehmen" },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820201",
    mpn: "CUB-HLD-HPP-BLK",
    googleProductCategory: "10404",
    productType: "Accessories > Bottle Cages",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 10,
    additionalImages: [],
  },
  {
    id: "vaude-cyclist-pack-fahrradtasche",
    title: "VAUDE Cyclist Pack Fahrradtasche schwarz",
    brand: "VAUDE",
    category: "ACCESSOIRES",
    categoryLabel: "FAHRRADTASCHEN",
    price: 117.9,
    image: "/img/prod/vaude-cyclist-pack-fahrradtasche-schwarz.jpg",
    imageFile: "/img/prod/vaude-cyclist-pack-fahrradtasche-schwarz.jpg",
    isDraft: false,
    description:
      "Schwarze VAUDE-Fahrradtasche mit Stauraum für Alltag und Touren. Der Hersteller beschreibt sie als robust und wetterfest.",
    details: [
      { label: "Farbe", value: "Schwarz" },
      { label: "Einsatz", value: "Alltag und längere Touren" },
      { label: "Merkmal", value: "Robust und wetterfest" },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820202",
    mpn: "VAU-CYC-PAK-BLK",
    googleProductCategory: "10404",
    productType: "Accessories > Bike Bags",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 10,
    additionalImages: [],
  },
  {
    id: "sigma-bc-10-0-sts-fahrradcomputer",
    title: "Sigma BC 10.0 STS Fahrradcomputer Kabellos",
    brand: "SIGMA",
    category: "ACCESSOIRES",
    categoryLabel: "FAHRRADCOMPUTER",
    price: 39.9,
    image: "/img/prod/sigma-bc-10-0-sts-fahrradcomputer-kabellos.webp",
    imageFile: "/img/prod/sigma-bc-10-0-sts-fahrradcomputer-kabellos.webp",
    isDraft: false,
    description:
      "Kabelloser SIGMA-Fahrradcomputer mit zehn Funktionen. Dazu gehören unter anderem Durchschnittsgeschwindigkeit, Tageskilometer und Aussentemperatur.",
    details: [
      { label: "Verbindung", value: "Kabellos" },
      { label: "Funktionen", value: "10" },
      {
        label: "Messwerte",
        value:
          "Unter anderem Durchschnittsgeschwindigkeit, Tageskilometer und Aussentemperatur",
      },
    ],
    // Google Merchant Center attributes
    gtin: "4004072310456",
    mpn: "SIG-BC10-STS",
    googleProductCategory: "10404",
    productType: "Accessories > Bike Computers",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 10,
    additionalImages: [],
  },
  {
    id: "shimano-tl-cn28-kettennieter",
    title: "Shimano TL-CN28 Kettennieter für 6- bis 11-fach Ketten",
    brand: "Shimano",
    category: "ACCESSOIRES",
    categoryLabel: "WERKZEUGE",
    price: 34.9,
    image: "/img/prod/shimano-tl-cn28-kettennieter.webp",
    imageFile: "/img/prod/shimano-tl-cn28-kettennieter.webp",
    isDraft: false,
    description:
      "Shimano-Werkzeug für Wartungs- und Reparaturarbeiten an Fahrradketten mit 6 bis 11 Gängen.",
    details: [
      { label: "Werkzeugtyp", value: "Kettennieter" },
      { label: "Kompatibilität", value: "6- bis 11-fach Ketten" },
    ],
    // Google Merchant Center attributes
    gtin: "4524667987654",
    mpn: "TL-CN28",
    googleProductCategory: "10404",
    productType: "Accessories > Bike Tools",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 10,
    additionalImages: [],
  },
  {
    id: "shimano-xc302-mtb-schuhe-ice-gray",
    title: "Shimano XC302 MTB-Schuhe ice gray",
    brand: "Shimano",
    category: "Kleidung",
    categoryLabel: "FAHRRADSCHUHE",
    price: 114.9,
    image: "/img/prod/shimano-xc302-mtb-schuhe-ice-gray.webp",
    imageFile: "/img/prod/shimano-xc302-mtb-schuhe-ice-gray.webp",
    isDraft: false,
    description:
      "MTB-Schuh mit BOA-Einstellsystem, nahtlos integrierter Zwischensohle und Oberschuh sowie glasfaserverstärkter Nylonsohle.",
    details: [
      { label: "Einstellsystem", value: "Kreuzschnürung und BOA" },
      { label: "Sohle", value: "Glasfaserverstärktes Nylon" },
      { label: "Einsatz", value: "XC-Racing" },
    ],
    // Google Merchant Center attributes
    gtin: "4524667987655",
    mpn: "SH-XC302-ICE",
    googleProductCategory: "1604",
    productType: "Clothing > Cycling Shoes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 10,
    additionalImages: [],
    color: "Ice Gray",
    size: "42",
    gender: "unisex",
    ageGroup: "adult",
  },
  {
    id: "gonso-save-pants-therm-mercury-gray",
    title: "Gonso Save Pants Therm Mercury Gray",
    brand: "Gonso",
    category: "Kleidung",
    categoryLabel: "FAHRRADHOSEN",
    price: 149.9,
    image: "/img/prod/gonso-save-pants-therm-mercury-gray.webp",
    imageFile: "/img/prod/gonso-save-pants-therm-mercury-gray.webp",
    isDraft: false,
    description:
      "Warme Allwetter-Fahrradhose für kalte Tage mit Primaloft-Isolierung und G-TEX-Aussenschicht. Getapte Nähte und eine Wassersäule von 10.000 mm schützen vor Nässe.",
    details: [
      { label: "Isolierung", value: "Primaloft" },
      { label: "Material", value: "G-TEX" },
      { label: "Wassersäule", value: "10.000 mm" },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820133",
    mpn: "GON-SAV-PNT-TH-MG",
    googleProductCategory: "1604",
    productType: "Clothing > Cycling Pants",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 20,
    additionalImages: [],
    color: "Mercury Gray",
    size: "M",
    gender: "male",
    ageGroup: "adult",
  },
  {
    id: "vaude-minaki-jacket-iv-herren-neon-yellow",
    title: "VAUDE Minaki Jacket IV Herren neon yellow",
    brand: "VAUDE",
    category: "Kleidung",
    categoryLabel: "JACKEN",
    price: 149.9,
    image: "/img/prod/vaude-minaki-jacket-iv-herren-neon-yellow.webp",
    imageFile: "/img/prod/vaude-minaki-jacket-iv-herren-neon-yellow.webp",
    isDraft: false,
    description:
      "Herrenjacke in Neon-Gelb, die laut Hersteller leicht, wasserabweisend und atmungsaktiv ist.",
    details: [
      { label: "Farbe", value: "Neon-Gelb" },
      { label: "Eigenschaften", value: "Wasserabweisend und atmungsaktiv" },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820134",
    mpn: "VAU-MNK-IV-NY",
    googleProductCategory: "1604",
    productType: "Clothing > Cycling Jackets",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 18,
    additionalImages: [],
    color: "Neon Yellow",
    size: "M",
    gender: "male",
    ageGroup: "adult",
  },
  {
    id: "zimtstern-bulletz-shirt-ls-men",
    title: "Zimtstern Bulletz Shirt LS Men Pirate Black/Jester Red",
    brand: "Zimtstern",
    category: "Kleidung",
    categoryLabel: "LANGARMSHIRTS",
    price: 45.9,
    image:
      "/img/prod/zimtstern-bulletz-shirt-ls-men-pirate-black-jester-red.webp",
    imageFile:
      "/img/prod/zimtstern-bulletz-shirt-ls-men-pirate-black-jester-red.webp",
    isDraft: false,
    description:
      "Langärmeliges MTB-Shirt für Downhill und Freeride aus schnell trocknendem S.Café-Polyester. Das Material wirkt geruchshemmend und bietet UV-Schutz.",
    details: [
      { label: "Material", value: "Polyester mit S.Café-Technologie" },
      {
        label: "Merkmale",
        value: "Schnelltrocknend, geruchshemmend und UV-Schutz",
      },
      { label: "Einsatz", value: "Downhill und Freeride" },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820135",
    mpn: "ZIM-BUL-LS-PBJR",
    googleProductCategory: "1604",
    productType: "Clothing > Long Sleeve Shirts",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 30,
    additionalImages: [],
    color: "Pirate Black/Jester Red",
    size: "M",
    gender: "male",
    ageGroup: "adult",
  },
  {
    id: "zimtstern-pureflowz-shirt-3-4-men",
    title: "Zimtstern PureFlowz Shirt 3/4 Men Pacific / High Rise",
    brand: "Zimtstern",
    category: "Kleidung",
    categoryLabel: "TRIKOTS",
    price: 45.9,
    oldPrice: 47.9,
    discount: "-4 %",
    savings: 2,
    image: "/img/prod/zimtstern-pureflowz-shirt-3-4-men-pacific-high-rise.webp",
    imageFile:
      "/img/prod/zimtstern-pureflowz-shirt-3-4-men-pacific-high-rise.webp",
    badgePromo: true,
    isDraft: false,
    description:
      "3/4-armiges Trail-Shirt aus Drirelease-Polyester-Baumwollmix mit seitlicher Reissverschlusstasche. Ein Silikonprint am Rückensaum hilft, das Verrutschen zu verhindern.",
    details: [
      {
        label: "Material",
        value: "Drirelease-Polyester-Baumwollmix, 140 g/m²",
      },
      { label: "Tasche", value: "Seitliche Reissverschlusstasche" },
      {
        label: "Weitere Merkmale",
        value: "Silikonprint am Rückensaum und reflektierende Logos",
      },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820136",
    mpn: "ZIM-PUR-34-PHR",
    googleProductCategory: "1604",
    productType: "Clothing > Cycling Jerseys",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 25,
    additionalImages: [],
    color: "Pacific/High Rise",
    size: "M",
    gender: "male",
    ageGroup: "adult",
  },
  {
    id: "vaude-tura-gloves-ii-schwarz",
    title: "VAUDE Tura Gloves II schwarz",
    brand: "VAUDE",
    category: "Kleidung",
    categoryLabel: "HANDSCHUHE",
    price: 58.9,
    image: "/img/prod/vaude-tura-gloves-ii-schwarz.jpg",
    imageFile: "/img/prod/vaude-tura-gloves-ii-schwarz.jpg",
    isDraft: false,
    description:
      "Warme Radhandschuhe von VAUDE mit wind- und wasserdichten sowie atmungsaktiven Eigenschaften. Die E-Touch-Funktion erlaubt die Bedienung von Touchscreens.",
    details: [
      {
        label: "Eigenschaften",
        value: "Winddicht, wasserdicht und atmungsaktiv",
      },
      { label: "Wärme", value: "Warme Ausführung" },
      { label: "Funktion", value: "E-Touch" },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820137",
    mpn: "VAU-TUR-GLV-BLK",
    googleProductCategory: "1604",
    productType: "Clothing > Cycling Gloves",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 40,
    additionalImages: [],
    color: "Schwarz",
    size: "M",
    gender: "male",
    ageGroup: "adult",
  },
  {
    id: "gonso-save-jacket-trail-herren",
    title: "Gonso SAVE JACKET TRAIL - Herren-All-Jacke-2,5L black",
    brand: "Gonso",
    category: "Kleidung",
    categoryLabel: "REGENJACKEN",
    price: 199.9,
    image: "/img/prod/gonso-save-jacket-trail-herren-all-jacke-black.webp",
    imageFile: "/img/prod/gonso-save-jacket-trail-herren-all-jacke-black.webp",
    isDraft: false,
    description:
      "Herren-Regenjacke mit G-Tex-2,5-Lagenlaminat und Kapuze. Die wind- und wasserdichte Membran hat eine Wassersäule von 10.000 mm.",
    details: [
      { label: "Material", value: "G-Tex, 2,5-Lagenlaminat" },
      { label: "Wassersäule", value: "10.000 mm" },
      { label: "Merkmale", value: "Kapuze und hochgeschnittener Kragen" },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820138",
    mpn: "GON-SAV-JKT-TR-BLK",
    googleProductCategory: "1604",
    productType: "Clothing > Rain Jackets",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 15,
    additionalImages: [],
    color: "Black",
    size: "M",
    gender: "male",
    ageGroup: "adult",
  },
  {
    id: "vaude-m-fluid-full-zip-rain-pants-ii",
    title: "VAUDE M's Fluid Full-Zip Rain Pants II Herren schwarz",
    brand: "VAUDE",
    category: "Kleidung",
    categoryLabel: "REGENHOSEN",
    price: 106.9,
    image: "/img/prod/vaude-m-fluid-full-zip-rain-pants-ii-herren-schwarz.webp",
    imageFile:
      "/img/prod/vaude-m-fluid-full-zip-rain-pants-ii-herren-schwarz.webp",
    isDraft: false,
    description:
      "Wasserdichte und atmungsaktive Herren-Regenhose mit durchgehendem Reissverschluss zum leichteren An- und Ausziehen.",
    details: [
      { label: "Farbe", value: "Schwarz" },
      { label: "Eigenschaften", value: "Wasserdicht und atmungsaktiv" },
      { label: "Verschluss", value: "Full-Zip" },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820139",
    mpn: "VAU-FLD-RPN-BLK",
    googleProductCategory: "1604",
    productType: "Clothing > Rain Pants",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 22,
    additionalImages: [],
    color: "Black",
    size: "M",
    gender: "male",
    ageGroup: "adult",
  },
  {
    id: "cube-gravel-short-black",
    title: "Cube GRAVEL Short black",
    brand: "CUBE",
    category: "Kleidung",
    categoryLabel: "GRAVEL-SHORTS",
    price: 69.9,
    oldPrice: 79.95,
    discount: "-13 %",
    savings: 10.05,
    image: "/img/prod/cube-gravel-short-black.webp",
    imageFile: "/img/prod/cube-gravel-short-black.webp",
    badgePromo: true,
    isDraft: false,
    description:
      "Robuste CUBE-Shorts aus Funktionsmaterial für Gravel-Touren. Mehrere Taschen bieten Stauraum; der Bund lässt sich mit einem Gürtel in der Weite anpassen.",
    details: [
      { label: "Material", value: "Widerstandsfähiges Funktionsmaterial" },
      { label: "Taschen", value: "Mehrere Taschen" },
      { label: "Bund", value: "Weitenregulierung mit Gürtel" },
    ],
    // Google Merchant Center attributes
    gtin: "4260478820140",
    mpn: "CUBE-GRV-SHT-BLK",
    googleProductCategory: "1604",
    productType: "Clothing > Cycling Shorts",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 28,
    additionalImages: [],
    color: "Black",
    size: "M",
    gender: "male",
    ageGroup: "adult",
  },

  {
    id: "academy-grade-5-24-ocean-2027",
    title: 'ACADEMY Grade 5 24" Ocean (2027)',
    brand: "ACADEMY",
    category: "kinder",
    categoryLabel: "kinderFAHRRÄDER",
    price: 549.99,
    image: "/img/prod/academy-grade-5-24-ocean-2027.webp",
    imageFile: "/img/prod/academy-grade-5-24-ocean-2027.webp",
    isDraft: false,
    description:
      "Leichtes 24-Zoll-kinderfahrrad von ACADEMY für den Alltag und den Weg zur Schule.",
    details: [
      { label: "Laufradgrösse", value: "24 Zoll" },
      { label: "Einsatz", value: "Alltag und Schulweg" },
      { label: "Farbe", value: "Ocean" },
    ],
    // Google Merchant Center attributes
    gtin: "8594123456791",
    mpn: "ACA-GR5-24-OCN",
    googleProductCategory: "3235",
    productType: "Bikes > Kids Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 10,
    additionalImages: [
      "/img/prod/academy-grade-5-24-ocean-side.webp"
    ],
    ageGroup: "kids",
  },
  {
    id: "academy-grade-4-20-blue-2027",
    title: 'ACADEMY Grade 4 20" Blue (2027)',
    brand: "ACADEMY",
    category: "kinder",
    categoryLabel: "kinderFAHRRÄDER",
    price: 489.99,
    image: "/img/prod/academy-grade-4-20-blue-2027.webp",
    imageFile: "/img/prod/academy-grade-4-20-blue-2027.webp",
    isDraft: false,
    description:
      "20-Zoll-kinderfahrrad von ACADEMY mit leichter Bauweise und ergonomisch entwickeltem Rahmen.",
    details: [
      { label: "Laufradgrösse", value: "20 Zoll" },
      { label: "Farbe", value: "Blue" },
      {
        label: "Merkmal",
        value: "Leichte Bauweise und ergonomische Geometrie",
      },
    ],
    // Google Merchant Center attributes
    gtin: "8594123456792",
    mpn: "ACA-GR4-20-BLU",
    googleProductCategory: "3235",
    productType: "Bikes > Kids Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 12,
    additionalImages: [
      "/img/prod/academy-grade-4-20-blue-side.webp"
    ],
    ageGroup: "kids",
  },
  {
    id: "academy-s-grade-gravel-5-24-forest-2027",
    title: 'ACCADEMY S-grade Gravel 5 24" Forest (2027)',
    brand: "ACADEMY",
    category: "kinder",
    categoryLabel: "JUGEND-GRAVELBIKES",
    price: 829.99,
    image: "/img/prod/academy-s-grade-gravel-5-24-forest-2027.webp",
    imageFile: "/img/prod/academy-s-grade-gravel-5-24-forest-2027.webp",
    isDraft: false,
    description:
      "24-Zoll-Jugend-Gravelbike mit Aluminiumrahmen, breiten Reifen und Microshift-Advent-Schaltung mit zehn Gängen.",
    details: [
      { label: "Laufradgrösse", value: "24 Zoll" },
      { label: "Rahmen", value: "Aluminium" },
      { label: "Schaltung", value: "Microshift Advent, 1×10 Gänge" },
    ],
    // Google Merchant Center attributes
    gtin: "8594123456793",
    mpn: "ACA-SGR5-24-FRST",
    googleProductCategory: "3235",
    productType: "Bikes > Youth Gravel Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 5,
    additionalImages: [
      "/img/prod/academy-s-grade-gravel-side.webp"
    ],
    ageGroup: "kids",
  },
  {
    id: "academy-grade-4-belt-20-ocean-2027",
    title: 'ACADEMY Grade 4 Belt 20" Ocean (2027)',
    brand: "ACADEMY",
    category: "kinder",
    categoryLabel: "kinderFAHRRÄDER",
    price: 599.99,
    image: "/img/prod/academy-grade-4-belt-20-ocean-2027.webp",
    imageFile: "/img/prod/academy-grade-4-belt-20-ocean-2027.webp",
    isDraft: false,
    description:
      "20-Zoll-kinderfahrrad von ACADEMY mit Riemenantrieb, leichter Bauweise und ergonomisch entwickelter Geometrie.",
    details: [
      { label: "Laufradgrösse", value: "20 Zoll" },
      { label: "Antrieb", value: "Riemenantrieb" },
      { label: "Farbe", value: "Ocean" },
    ],
    // Google Merchant Center attributes
    gtin: "8594123456794",
    mpn: "ACA-GR4-BLT-20-OCN",
    googleProductCategory: "3235",
    productType: "Bikes > Kids Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 8,
    additionalImages: [
      "/img/prod/academy-grade-4-belt-ocean-side.webp"
    ],
    ageGroup: "kids",
  },
  {
    id: "academy-grade-4-belt-20-yellow-2027",
    title: 'ACADEMY Grade 4 Belt 20" Yellow (2027)',
    brand: "ACADEMY",
    category: "kinder",
    categoryLabel: "kinderFAHRRÄDER",
    price: 599.99,
    image: "/img/prod/academy-grade-4-belt-20-yellow-2027.webp",
    imageFile: "/img/prod/academy-grade-4-belt-20-yellow-2027.webp",
    isDraft: false,
    description:
      "20-Zoll-kinderfahrrad von ACADEMY mit Riemenantrieb, leichter Bauweise und ergonomisch entwickelter Geometrie.",
    details: [
      { label: "Laufradgrösse", value: "20 Zoll" },
      { label: "Antrieb", value: "Riemenantrieb" },
      { label: "Farbe", value: "Yellow" },
    ],
    // Google Merchant Center attributes
    gtin: "8594123456795",
    mpn: "ACA-GR4-BLT-20-YLW",
    googleProductCategory: "3235",
    productType: "Bikes > Kids Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 8,
    additionalImages: [
      "/img/prod/academy-grade-4-belt-yellow-side.webp"
    ],
    ageGroup: "kids",
  },
  {
    id: "cannondale-kids-trail-26-tungsten-blue-2027",
    title: "Cannondale Kids Trail 26 Tungsten Blue (2027)",
    brand: "Cannondale",
    category: "kinder",
    categoryLabel: "kinderFAHRRÄDER",
    price: 599,
    image: "/img/prod/cannondale-kids-trail-26-tungsten-blue-2027.webp",
    imageFile: "/img/prod/cannondale-kids-trail-26-tungsten-blue-2027.webp",
    isDraft: false,
    description:
      "26-Zoll-Jugendfahrrad mit Aluminiumrahmen, 8-Gang-Schaltung von Shimano/microSHIFT, Suntour-NEX-Federgabel und mechanischen Tektro-Scheibenbremsen.",
    details: [
      { label: "Laufradgrösse", value: "26 Zoll" },
      { label: "Rahmen", value: "SmartForm C3 Aluminium" },
      { label: "Schaltung", value: "Shimano/microSHIFT, 8 Gänge" },
      { label: "Bremsen", value: "Mechanische Tektro-Scheibenbremsen" },
    ],
    // Google Merchant Center attributes
    gtin: "8846039876543",
    mpn: "CAN-KDS-TRL-26-TB",
    googleProductCategory: "3235",
    productType: "Bikes > Kids Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 6,
    additionalImages: [
      "/img/prod/cannondale-kids-trail-side.webp"
    ],
    ageGroup: "kids",
  },
  {
    id: "puky-cyke-24-8-active-dusty-sand-black-2027",
    title: "PUKY CYKE 24-8 ACTIVE dusty sand/black (2027)",
    brand: "PUKY",
    category: "kinder",
    categoryLabel: "kinderFAHRRÄDER",
    price: 569,
    compareAtPrice: 579.9,
    priceVerified: false,
    reviewsVerified: false,
    image: "/img/prod/puky-cyke-24-8-active-dusty-sand-black-2027.webp",
    imageFile: "/img/prod/puky-cyke-24-8-active-dusty-sand-black-2027.webp",
    badgePromo: true,
    isDraft: false,
    description:
      "24-Zoll-kinderfahrrad für kinder ab 8 Jahren mit Aluminiumrahmen, Shimano-Schaltung mit acht Gängen und Strassenausstattung.",
    details: [
      { label: "Laufradgrösse", value: "24 Zoll" },
      { label: "Empfohlenes Alter", value: "Ab 8 Jahren" },
      { label: "Schaltung", value: "Shimano, 8 Gänge" },
    ],
    // Google Merchant Center attributes
    gtin: "4010998765432",
    mpn: "PUKY-CYKE-24-8-DSB",
    googleProductCategory: "3235",
    productType: "Bikes > Kids Bikes",
    availability: "in_stock",
    condition: "new",
    stockQuantity: 15,
    additionalImages: [
      "/img/prod/puky-cyke-24-8-side.webp"
    ],
    ageGroup: "kids",
  },
];

export const productsData: Product[] = [
  ...bikeProducts.map((product) => {
    const price = Math.round((product.price * 0.97) / 5) * 5;
    const compareAtPrice = product.compareAtPrice;
    const savings = compareAtPrice ? compareAtPrice - price : undefined;
    const discount = compareAtPrice ? `-${Math.round((savings! / compareAtPrice) * 100)} %` : undefined;

    return {
      ...product,
      price,
      compareAtPrice,
      priceVerified: false,           // Par défaut non vérifié - à valider par le client
      discount,
      savings,
      reviewsVerified: false,         // Par défaut non vérifié - à valider quand vrais avis
    };
  }),
  ...additionalProducts.map((product) => ({
    ...product,
    compareAtPrice: product.compareAtPrice,
    priceVerified: false,
    reviewsVerified: false,
  })),
];
