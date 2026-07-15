export type ProductCategory =
  | "hollow-blocks"
  | "solid-bricks"
  | "interlock"
  | "curbstones";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  dimensions: string;
  weight: string;
  density: string;
  compressiveStrength: string;
  fireResistance: string;
  waterAbsorption: string;
  loadedSurfaceArea?: string;
  featured: boolean;
  description: string;
  applications: string[];
  materials: string[];
  packaging: string[];
  standards: string[];
  colors?: string[];
  blocksPerM2?: string;
  weightPerM2?: string;
  thickness?: string;
  blocksPerPallet?: string;
}

export const productCardSpecFields = [
  { labelKey: "products.card.weight", field: "weight" },
  { labelKey: "products.card.density", field: "density" },
  { labelKey: "products.card.compressive", field: "quickCompressive" },
  { labelKey: "products.card.waterAbs", field: "waterAbsorption" },
] as const;

export const productDetailSpecFields = [
  { labelKey: "productDetail.specs.dimensions", field: "dimensions" },
  { labelKey: "productDetail.specs.weight", field: "weight" },
  { labelKey: "productDetail.specs.density", field: "density" },
  {
    labelKey: "productDetail.specs.compressiveStrength",
    field: "compressiveStrength",
  },
  { labelKey: "productDetail.specs.fireResistance", field: "fireResistance" },
  { labelKey: "productDetail.specs.waterAbsorption", field: "waterAbsorption" },
  {
    labelKey: "productDetail.specs.loadedSurfaceArea",
    field: "loadedSurfaceArea",
    optional: true,
  },
  { labelKey: "productDetail.specs.thickness", field: "thickness", optional: true },
  { labelKey: "productDetail.specs.blocksPerM2", field: "blocksPerM2", optional: true },
  { labelKey: "productDetail.specs.weightPerM2", field: "weightPerM2", optional: true },
  { labelKey: "productDetail.specs.blocksPerPallet", field: "blocksPerPallet", optional: true },
] as const;

export const productQuickSpecFields = [
  { labelKey: "productDetail.quickSpec.weight", field: "weight" },
  { labelKey: "productDetail.quickSpec.density", field: "density" },
  { labelKey: "productDetail.quickSpec.compressive", field: "quickCompressive" },
  { labelKey: "productDetail.quickSpec.fireResist", field: "fireResistance" },
  { labelKey: "productDetail.quickSpec.waterAbs", field: "waterAbsorption" },
  {
    labelKey: "productDetail.quickSpec.surfaceArea",
    field: "loadedSurfaceArea",
    optional: true,
  },
] as const;

export const products: Product[] = [
  {
    id: "sb-6x10x20",
    name: "Solid Brick 6×10×20",
    category: "solid-bricks",
    dimensions: "L: 20 cm × H: 6 cm × W: 10 cm (±2%)",
    weight: "2.2 – 2.4 kg",
    density: "2000 kg/m³",
    compressiveStrength: "13.1 MPa (min)",
    fireResistance: "2 hours (min)",
    waterAbsorption: "5%",
    loadedSurfaceArea: "200 cm²",
    blocksPerPallet: "1040 قطعة",
    featured: true,
    description:
      "Heavy density concrete solid brick suitable for load-bearing and partition walls. Manufactured to Egyptian standards with high-grade Portland cement.",
    applications: [
      "Load-bearing walls",
      "Partition walls",
      "External facades",
      "Boundary walls",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
  {
    id: "sb-6x12x25",
    name: "Solid Brick 6×12×25",
    category: "solid-bricks",
    dimensions: "L: 25 cm × H: 6 cm × W: 12 cm (±2%)",
    weight: "3.6 – 3.75 kg",
    density: "2085 kg/m³",
    compressiveStrength: "13.1 MPa (min)",
    fireResistance: "2 hours (min)",
    waterAbsorption: "5%",
    loadedSurfaceArea: "300 cm²",
    blocksPerPallet: "640 قطعة",
    featured: false,
    description:
      "Larger format solid brick with enhanced structural capacity. Ideal for projects requiring wider wall construction.",
    applications: [
      "Load-bearing walls",
      "Heavy-duty partition walls",
      "External facades",
      "Retaining walls",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
  {
    id: "hb-10x20x40",
    name: "Hollow Block 10×20×40",
    category: "hollow-blocks",
    dimensions: "L: 40 cm × H: 20 cm × W: 10 cm (±2%)",
    weight: "11 – 11.5 kg",
    density: "2000 kg/m³",
    compressiveStrength: "4.14 – 7 MPa (non-bearing) / 13.1 MPa (bearing)",
    fireResistance: "1 hour (min)",
    waterAbsorption: "5%",
    loadedSurfaceArea: "280 cm²",
    blocksPerPallet: "210 قطعة",
    featured: true,
    description:
      "Standard hollow concrete block for non-bearing and bearing wall applications. Lightweight design reduces structural load while maintaining strength.",
    applications: [
      "Non-bearing interior walls",
      "Bearing walls (reinforced)",
      "Thermal insulation walls",
      "Commercial construction",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
  {
    id: "hb-12x20x40",
    name: "Hollow Block 12×20×40",
    category: "hollow-blocks",
    dimensions: "L: 40 cm × H: 20 cm × W: 12 cm (±2%)",
    weight: "13.5 – 13.75 kg",
    density: "2200 kg/m³",
    compressiveStrength: "4.11 – 7 MPa (non-bearing) / 13.1 MPa (bearing)",
    fireResistance: "1 hour (min)",
    waterAbsorption: "5%",
    loadedSurfaceArea: "224 cm²",
    blocksPerPallet: "186 قطعة",
    featured: false,
    description:
      "Medium-width hollow block providing enhanced structural performance. Suitable for both residential and commercial applications.",
    applications: [
      "Structural walls",
      "External walls",
      "Fire-rated partitions",
      "Industrial facilities",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
  {
    id: "hb-20x20x40",
    name: "Hollow Block 20×20×40",
    category: "hollow-blocks",
    dimensions: "L: 40 cm × H: 20 cm × W: 20 cm (±2%)",
    weight: "20 – 20.5 kg",
    density: "2200 kg/m³",
    compressiveStrength: "4.14 – 7 MPa (non-bearing) / 13.1 MPa (bearing)",
    fireResistance: "2 hours (min)",
    waterAbsorption: "5%",
    loadedSurfaceArea: "416 cm²",
    blocksPerPallet: "105 قطعة",
    featured: true,
    description:
      "Wide-format hollow block offering superior thermal and acoustic insulation. Preferred for high-rise and large commercial structures.",
    applications: [
      "High-rise buildings",
      "Commercial complexes",
      "Thermal insulation walls",
      "Sound-resistant walls",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
  {
    id: "hb-25x20x40",
    name: "Hollow Block 25×20×40",
    category: "hollow-blocks",
    dimensions: "L: 40 cm × H: 20 cm × W: 25 cm (±2%)",
    weight: "24.5 – 25 kg",
    density: "2200 kg/m³",
    compressiveStrength: "4.14 – 7 MPa (non-bearing) / 13.1 MPa (bearing)",
    fireResistance: "2 – 3 hours",
    waterAbsorption: "5%",
    loadedSurfaceArea: "422 cm²",
    blocksPerPallet: "84 قطعة",
    featured: false,
    description:
      "Extra-wide hollow block for maximum insulation and structural integrity. Engineered for demanding construction environments.",
    applications: [
      "Industrial buildings",
      "Cold storage facilities",
      "Maximum insulation walls",
      "High-load structures",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
  {
    id: "il-rect-6",
    name: "Rectangular Interlock Paver 6×10×20",
    category: "interlock",
    dimensions: "L: 20 cm × W: 10 cm × T: 6 cm",
    weight: "135 kg/m²",
    density: "2200 kg/m³",
    compressiveStrength: "250 – 550 kg/cm²",
    fireResistance: "N/A",
    waterAbsorption: "5%",
    thickness: "6 cm & 8 cm",
    weightPerM2: "135 – 175 kg/m²",
    blocksPerM2: "50 بلاطة / م2",
    colors: ["Red", "Yellow", "Dark Gray", "Black"],
    featured: true,
    description:
      "Classic rectangular interlocking paver for pedestrian and vehicular areas. Available in multiple colors with custom face treatment options.",
    applications: [
      "Driveways",
      "Pedestrian walkways",
      "Parking areas",
      "Public plazas",
      "Landscape design",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
  {
    id: "il-hex-6",
    name: "Hexagonal Interlock Paver 6×20×23",
    category: "interlock",
    dimensions: "L: 23 cm × W: 20 cm × T: 6 cm",
    weight: "135 kg/m²",
    density: "2200 kg/m³",
    compressiveStrength: "250 – 550 kg/cm²",
    fireResistance: "N/A",
    waterAbsorption: "5%",
    thickness: "6 cm & 8 cm",
    blocksPerM2: "29 بلاطة / م2",
    weightPerM2: "135 – 175 kg/m²",
    colors: ["Red", "Yellow", "Dark Gray", "Black"],
    featured: true,
    description:
      "Distinctive hexagonal paver delivering a unique aesthetic for premium landscaping and architectural paving projects.",
    applications: [
      "Garden paths",
      "Decorative plazas",
      "Resort & hotel landscapes",
      "Public parks",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
  {
    id: "il-ishape-6",
    name: "I-Shape Interlock Paver 6×16.5×20",
    category: "interlock",
    dimensions: "L: 20 cm × W: 16.5 cm × T: 6 cm",
    weight: "135 kg/m²",
    density: "2200 kg/m³",
    compressiveStrength: "250 – 550 kg/cm²",
    fireResistance: "N/A",
    waterAbsorption: "5%",
    thickness: "6 cm & 8 cm",
    weightPerM2: "135 – 175 kg/m²",
    blocksPerM2: "50 بلاطة / م2",
    colors: ["Red", "Yellow", "Dark Gray", "Black"],
    featured: false,
    description:
      "I-shaped interlock paver with superior interlocking capability. Ideal for high-traffic areas requiring maximum stability.",
    applications: [
      "Industrial yards",
      "Logistics centers",
      "High-traffic roads",
      "Port facilities",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
  {
    id: "cs-medium-50",
    name: "Medium Curbstone 50×30×15/12",
    category: "curbstones",
    dimensions: "L: 50 cm × H: 30 cm × W: 15/12 cm",
    weight: "~45 kg",
    density: "2200 kg/m³",
    compressiveStrength: "50 MPa (min)",
    fireResistance: "2 hours",
    waterAbsorption: "3%",
    featured: true,
    description:
      "Standard road curbstone manufactured to Egyptian highway specifications. Provides durable edge demarcation for roads and pavements.",
    applications: [
      "Road edge separation",
      "Pavement boundaries",
      "Parking lot delineation",
      "Landscaping borders",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
  {
    id: "cs-medium-100",
    name: "Medium Curbstone 100×30×15/12",
    category: "curbstones",
    dimensions: "L: 100 cm × H: 30 cm × W: 15/12 cm",
    weight: "~90 kg",
    density: "2200 kg/m³",
    compressiveStrength: "50 MPa (min)",
    fireResistance: "2 hours",
    waterAbsorption: "3%",
    featured: false,
    description:
      "Full-length curbstone for major road and highway projects. Reduces joint frequency and improves aesthetic continuity.",
    applications: [
      "Highway edge barriers",
      "Major road construction",
      "Urban road separation",
      "Bridge abutments",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
  {
    id: "cs-garden-8",
    name: "Garden Curbstone 8×25×50",
    category: "curbstones",
    dimensions: "L: 50 cm × H: 25 cm × W: 8 cm",
    weight: "~25 kg",
    density: "2200 kg/m³",
    compressiveStrength: "45 MPa (min)",
    fireResistance: "2 hours",
    waterAbsorption: "3%",
    featured: false,
    description:
      "Slender garden curbstone for landscape edging and ornamental borders. Lightweight design for easy installation.",
    applications: [
      "Garden edging",
      "Landscape borders",
      "Flower bed separation",
      "Residential paths",
    ],
    materials: ["High grade Portland cement", "Dolomite aggregates", "Sand"],
    packaging: [
      "Wooden pallet",
      "PVC & Stretch wrap",
      "Production date on each pallet",
    ],
    standards: ["Egyptian Standards (1292-2015)"],
  },
];

export const categories = [
  {
    id: "hollow-blocks" as ProductCategory,
    label: "Hollow Blocks",
    description:
      "Heavy density concrete hollow blocks for load-bearing and non-load-bearing wall construction.",
    gradient: "from-slate-700 to-slate-900",
  },
  {
    id: "solid-bricks" as ProductCategory,
    label: "Solid Bricks",
    description:
      "High-density solid bricks conforming to Egyptian standards for durable structural applications.",
    gradient: "from-stone-600 to-stone-800",
  },
  {
    id: "interlock" as ProductCategory,
    label: "Interlock Pavers",
    description:
      "Interlocking concrete pavers in multiple shapes and colors for roads, walkways, and landscapes.",
    gradient: "from-zinc-600 to-zinc-900",
  },
  {
    id: "curbstones" as ProductCategory,
    label: "Curbstones",
    description:
      "Precision-formed curbstones for road separation, garden edging, and vehicle barriers.",
    gradient: "from-neutral-600 to-neutral-900",
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export const categoryVisual: Record<string, string> = {
  "hollow-blocks": "from-slate-800 to-slate-900",
  "solid-bricks": "from-stone-700 to-stone-900",
  interlock: "from-zinc-700 to-zinc-900",
  curbstones: "from-neutral-700 to-neutral-900",
};

export const categorySymbol: Record<string, string> = {
  "hollow-blocks": "◻◻",
  "solid-bricks": "▪▪▪",
  interlock: "⬡⬡",
  curbstones: "▬▬",
};
