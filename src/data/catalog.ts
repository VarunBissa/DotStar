export interface ColorwayOption {
  id: string;
  name: string;
  tcx: string;
  hex: string;
  accentHex: string;
  filterCss: string;
}

export function withBasePath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${basePath}${path}`;
}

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
  colorways: ColorwayOption[];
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
  strikeOffLead: string;
}

export interface CustomStep {
  step: string;
  title: string;
  deliverable: string;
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
    image: withBasePath("/images/slots/swatch-botanical.svg"),
    imageAlt: "Botanical textile print swatch placeholder with sage and umber foliage repeat",
    colorways: [
      {
        id: "sage-umber",
        name: "Sage & Umber",
        tcx: "17-0115 TCX",
        hex: "#6e7f63",
        accentHex: "#6a4c38",
        filterCss: "none",
      },
      {
        id: "cobalt-chalk",
        name: "Cobalt & Chalk",
        tcx: "18-4036 TCX",
        hex: "#3d5a80",
        accentHex: "#d8cfc2",
        filterCss: "hue-rotate(92deg) saturate(0.95)",
      },
      {
        id: "ochre-moss",
        name: "Ochre & Moss",
        tcx: "15-1046 TCX",
        hex: "#b58343",
        accentHex: "#4d5940",
        filterCss: "hue-rotate(-48deg) saturate(1.12)",
      },
    ],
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
    image: withBasePath("/images/slots/swatch-geometric.svg"),
    imageAlt: "Geometric ikat textile print swatch placeholder in slate blue and warm linen",
    colorways: [
      {
        id: "slate-linen",
        name: "Slate & Linen",
        tcx: "18-4020 TCX",
        hex: "#4a6375",
        accentHex: "#cfc5b4",
        filterCss: "none",
      },
      {
        id: "terracotta-ecru",
        name: "Terracotta & Ecru",
        tcx: "17-1444 TCX",
        hex: "#a85c42",
        accentHex: "#e4dccf",
        filterCss: "hue-rotate(155deg) saturate(1.1)",
      },
      {
        id: "charcoal-bone",
        name: "Charcoal & Bone",
        tcx: "19-4007 TCX",
        hex: "#383633",
        accentHex: "#dcd5c9",
        filterCss: "grayscale(0.85) contrast(1.06)",
      },
    ],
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
    image: withBasePath("/images/slots/swatch-heritage.svg"),
    imageAlt: "Heritage floral textile print swatch placeholder in terracotta and umber",
    colorways: [
      {
        id: "madder-umber",
        name: "Madder & Umber",
        tcx: "18-1340 TCX",
        hex: "#9e5446",
        accentHex: "#5b4636",
        filterCss: "none",
      },
      {
        id: "indigo-parchment",
        name: "Indigo & Parchment",
        tcx: "19-4028 TCX",
        hex: "#33475b",
        accentHex: "#dfd7c8",
        filterCss: "hue-rotate(195deg) saturate(0.9)",
      },
      {
        id: "saffron-clay",
        name: "Saffron & Clay",
        tcx: "16-1148 TCX",
        hex: "#b67b3d",
        accentHex: "#7b5344",
        filterCss: "hue-rotate(28deg) saturate(1.08)",
      },
    ],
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
    image: withBasePath("/images/slots/swatch-abstract.svg"),
    imageAlt: "Contemporary abstract textile print swatch placeholder in ochre and charcoal",
    colorways: [
      {
        id: "ochre-charcoal",
        name: "Ochre & Charcoal",
        tcx: "16-1143 TCX",
        hex: "#a47440",
        accentHex: "#2e2b27",
        filterCss: "none",
      },
      {
        id: "verdigris-sand",
        name: "Verdigris & Sand",
        tcx: "16-5418 TCX",
        hex: "#4b7b73",
        accentHex: "#d6cbb8",
        filterCss: "hue-rotate(120deg) saturate(0.95)",
      },
      {
        id: "plum-stone",
        name: "Plum & Stone",
        tcx: "19-1725 TCX",
        hex: "#6a4551",
        accentHex: "#b8afa2",
        filterCss: "hue-rotate(-55deg) saturate(0.9)",
      },
    ],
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
    strikeOffLead: "7 days",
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
    strikeOffLead: "7 days",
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
    strikeOffLead: "10 days",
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
    strikeOffLead: "7 days",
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
    strikeOffLead: "6 days",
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
    strikeOffLead: "9 days",
  },
];

export const CUSTOM_STEPS: CustomStep[] = [
  {
    step: "01",
    title: "Artwork & brief intake",
    deliverable: "Deliverable: Printability & base cloth audit",
    detail:
      "Send layered PSD/AI files, hand-painted motifs, or reference moodboards along with your target base cloth and end-use.",
  },
  {
    step: "02",
    title: "Repeat & colorway CAD",
    deliverable: "Deliverable: Seamless repeat + TCX lab dips",
    detail:
      "Our textile studio engineers seamless repeats, color separations, and Pantone TPX/TCX lab dips matched to your seasonal palette.",
  },
  {
    step: "03",
    title: "Physical strike-off approval",
    deliverable: "Deliverable: A3 courier strike-off on greige",
    detail:
      "Receive A3 fabric strike-offs on your chosen greige quality to verify scale, saturation, and wash-fastness before bulk.",
  },
  {
    step: "04",
    title: "Export-packed bulk dispatch",
    deliverable: "Deliverable: AQL 2.5 inspection & freight docs",
    detail:
      "Roll-to-roll inspection, AQL grading, and export documentation prepared for air or sea freight worldwide.",
  },
];
