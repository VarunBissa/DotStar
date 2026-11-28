export interface PrintCollection {
  id: string;
  name: string;
  stainClass: "swatch-stain-1" | "swatch-stain-2" | "swatch-stain-3" | "swatch-stain-4";
  edition: string;
  technique: string;
  repeatSize: string;
  baseFabrics: string;
  moq: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface FabricSpec {
  id: string;
  name: string;
  category: "Woven" | "Knit";
  construction: string;
  gsm: string;
  width: string;
  printMethods: string;
  moq: string;
}

export interface CustomStep {
  step: string;
  title: string;
  detail: string;
}

export const PRINT_COLLECTIONS: PrintCollection[] = [
  {
    id: "botanical",
    name: "Botanical & Resort",
    stainClass: "swatch-stain-2",
    edition: "Series 01 · Reactive & Pigment",
    technique: "Digital reactive printing",
    repeatSize: "64 cm × 64 cm seamless",
    baseFabrics: "Viscose challis, linen, cotton voile",
    moq: "100 m per colorway",
    summary:
      "Large-scale foliage, coastal flora, and hand-drawn botanicals engineered for resortwear, shirting, and warm-weather dresses.",
    image: "/images/slots/swatch-botanical.svg",
    imageAlt: "Botanical textile print swatch placeholder with sage and umber foliage repeat",
  },
  {
    id: "geometric",
    name: "Geometric & Ikat",
    stainClass: "swatch-stain-4",
    edition: "Series 02 · Rotary & Digital",
    technique: "Rotary screen & digital",
    repeatSize: "32 cm × 32 cm half-drop",
    baseFabrics: "Cotton poplin, cambric, twill",
    moq: "150 m per colorway",
    summary:
      "Precision-registered architectural stripes, ikat-inspired weaves, and crisp micro-geometrics for structured shirting and home textiles.",
    image: "/images/slots/swatch-geometric.svg",
    imageAlt: "Geometric ikat textile print swatch placeholder in slate blue and warm linen",
  },
  {
    id: "heritage",
    name: "Heritage Floral",
    stainClass: "swatch-stain-1",
    edition: "Series 03 · Flatbed & Block",
    technique: "Flatbed screen & artisanal block",
    repeatSize: "48 cm × 48 cm full-drop",
    baseFabrics: "Mulmul, modal satin, silk-cotton",
    moq: "100 m per colorway",
    summary:
      "Archive-inspired paisleys, dense chintz borders, and hand-block textures adapted for high-clarity export screen runs.",
    image: "/images/slots/swatch-heritage.svg",
    imageAlt: "Heritage floral textile print swatch placeholder in terracotta and umber",
  },
  {
    id: "abstract",
    name: "Contemporary Abstract",
    stainClass: "swatch-stain-3",
    edition: "Series 04 · High-Definition Digital",
    technique: "High-definition digital inkjet",
    repeatSize: "72 cm × 90 cm engineered",
    baseFabrics: "Modal satin, single jersey, cupro",
    moq: "80 m per colorway",
    summary:
      "Painterly brush studies, tonal washes, and placement prints calibrated for tonal depth and soft hand-feel after wash.",
    image: "/images/slots/swatch-abstract.svg",
    imageAlt: "Contemporary abstract textile print swatch placeholder in ochre and charcoal",
  },
];

export const FABRIC_SPECS: FabricSpec[] = [
  {
    id: "poplin",
    name: "Combed Cotton Poplin",
    category: "Woven",
    construction: "40s × 40s · 133 × 72",
    gsm: "115 – 125",
    width: "145 cm",
    printMethods: "Digital reactive, rotary screen",
    moq: "150 m",
  },
  {
    id: "voile",
    name: "Cotton Voile & Cambric",
    category: "Woven",
    construction: "60s × 60s · 92 × 88",
    gsm: "75 – 90",
    width: "142 cm",
    printMethods: "Digital reactive, flatbed, hand-block",
    moq: "100 m",
  },
  {
    id: "linen",
    name: "European Flax Linen",
    category: "Woven",
    construction: "40 Lea × 40 Lea plain weave",
    gsm: "145 – 165",
    width: "138 cm",
    printMethods: "Digital pigment, reactive",
    moq: "100 m",
  },
  {
    id: "viscose",
    name: "Viscose Challis",
    category: "Woven",
    construction: "30s × 30s · 68 × 62",
    gsm: "120 – 130",
    width: "142 cm",
    printMethods: "Digital reactive, rotary screen",
    moq: "150 m",
  },
  {
    id: "modal",
    name: "Modal Satin",
    category: "Woven",
    construction: "60s × 60s satin weave",
    gsm: "110 – 120",
    width: "140 cm",
    printMethods: "High-definition digital reactive",
    moq: "80 m",
  },
  {
    id: "jersey",
    name: "Combed Single Jersey",
    category: "Knit",
    construction: "30s combed cotton · 5% elastane",
    gsm: "180 – 200",
    width: "160 cm",
    printMethods: "Digital reactive, pigment rotary",
    moq: "200 m",
  },
];

export const CUSTOM_STEPS: CustomStep[] = [
  {
    step: "01",
    title: "Artwork & brief intake",
    detail:
      "Send layered PSD/AI files, hand-painted motifs, or reference moodboards along with your target base cloth and end-use.",
  },
  {
    step: "02",
    title: "Repeat & colorway CAD",
    detail:
      "Our textile studio engineers seamless repeats, color separations, and Pantone TPX/TCX lab dips matched to your seasonal palette.",
  },
  {
    step: "03",
    title: "Physical strike-off approval",
    detail:
      "Receive A3 fabric strike-offs on your chosen greige quality to verify scale, saturation, and wash-fastness before bulk.",
  },
  {
    step: "04",
    title: "Export-packed bulk dispatch",
    detail:
      "Roll-to-roll inspection, AQL grading, and export documentation prepared for air or sea freight worldwide.",
  },
];
