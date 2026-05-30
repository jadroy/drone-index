export interface Drone {
  id: string;
  name: string;
  manufacturer: string;
  country?: string;        // Origin (e.g. "China", "USA")
  useCase?: string;        // "Cinematography", "Racing", "Agriculture", "Delivery", "Inspection", "Mapping", "Military"
  year?: number;
  cost?: string;           // displayable (e.g. "$2,199")
  status?: "In Production" | "Prototype" | "Concept" | "Discontinued" | "Anticipated";

  // Headline specs — drive the card stat rows
  weight?: number;         // grams (takeoff weight)
  flightTime?: number;     // minutes (max, per battery)
  maxSpeed?: number;       // km/h
  range?: number;          // km (max transmission range)
  camera?: string;         // e.g. "4/3 CMOS, 20MP, 5.1K"

  description?: string;
  imageUrl?: string;       // cover image
  imagePosition?: string;  // CSS object-position override
  imageFit?: "contain" | "cover";
  manufacturerUrl?: string;
  tags?: string[];         // short descriptor chips
}

export const drones: Drone[] = [
  {
    id: "dji-mavic-4-pro",
    name: "Mavic 4 Pro",
    manufacturer: "DJI",
    country: "China",
    useCase: "Cinematography",
    year: 2025,
    cost: "$2,199",
    status: "In Production",
    weight: 1063,
    flightTime: 51,
    maxSpeed: 90,
    range: 30,
    camera: "4/3 CMOS Hasselblad, 100MP, 6K/60fps",
    description: "Flagship folding camera drone with a 360° rotating gimbal and triple-camera array.",
    manufacturerUrl: "https://www.dji.com",
    tags: ["Folding", "Triple cam", "Omnidirectional sensing"],
  },
  {
    id: "dji-air-3s",
    name: "Air 3S",
    manufacturer: "DJI",
    country: "China",
    useCase: "Cinematography",
    year: 2024,
    cost: "$1,099",
    status: "In Production",
    weight: 724,
    flightTime: 45,
    maxSpeed: 75,
    range: 32,
    camera: "1\" CMOS, 50MP, 4K/120fps",
    description: "Dual-camera all-rounder with forward-facing LiDAR for low-light obstacle sensing.",
    manufacturerUrl: "https://www.dji.com",
    tags: ["Dual cam", "LiDAR", "Beginner-friendly"],
  },
  {
    id: "skydio-x10",
    name: "X10",
    manufacturer: "Skydio",
    country: "USA",
    useCase: "Inspection",
    year: 2024,
    cost: "Enterprise",
    status: "In Production",
    weight: 2300,
    flightTime: 40,
    maxSpeed: 72,
    range: 12,
    camera: "Dual 64MP + 48MP tele + thermal",
    description: "Autonomous inspection and public-safety drone with onboard AI obstacle avoidance.",
    manufacturerUrl: "https://www.skydio.com",
    tags: ["Autonomous", "Thermal", "NDAA"],
  },
  {
    id: "autel-evo-max-4t",
    name: "EVO Max 4T",
    manufacturer: "Autel Robotics",
    country: "USA / China",
    useCase: "Inspection",
    year: 2023,
    cost: "$8,999",
    status: "In Production",
    weight: 1620,
    flightTime: 42,
    maxSpeed: 65,
    range: 20,
    camera: "Wide 50MP + tele 48MP + thermal + laser rangefinder",
    description: "Industrial quad with a four-sensor payload aimed at mapping, search and inspection.",
    manufacturerUrl: "https://www.autelrobotics.com",
    tags: ["Industrial", "Thermal", "Rangefinder"],
  },
  {
    id: "dji-agras-t50",
    name: "Agras T50",
    manufacturer: "DJI",
    country: "China",
    useCase: "Agriculture",
    year: 2023,
    cost: "$19,000",
    status: "In Production",
    weight: 52000,
    flightTime: 18,
    maxSpeed: 36,
    range: 7,
    camera: "Dual FPV + binocular vision",
    description: "Heavy-lift spraying and spreading drone with a 40kg payload for large-scale farming.",
    manufacturerUrl: "https://www.dji.com",
    tags: ["Heavy-lift", "Spraying", "40kg payload"],
  },
  {
    id: "dji-avata-2",
    name: "Avata 2",
    manufacturer: "DJI",
    country: "China",
    useCase: "Racing",
    year: 2024,
    cost: "$999",
    status: "In Production",
    weight: 377,
    flightTime: 23,
    maxSpeed: 97,
    range: 13,
    camera: "1/1.3\" CMOS, 12MP, 4K/60fps",
    description: "Cinewhoop FPV drone with built-in prop guards, flown with goggles and motion control.",
    manufacturerUrl: "https://www.dji.com",
    tags: ["FPV", "Cinewhoop", "Goggles"],
  },
  {
    id: "parrot-anafi-ai",
    name: "ANAFI Ai",
    manufacturer: "Parrot",
    country: "France",
    useCase: "Mapping",
    year: 2021,
    cost: "$4,000",
    status: "In Production",
    weight: 898,
    flightTime: 32,
    maxSpeed: 55,
    range: 5,
    camera: "48MP, 4K HDR, 6× zoom",
    description: "4G-connected photogrammetry drone with secure data and a European supply chain.",
    manufacturerUrl: "https://www.parrot.com",
    tags: ["4G", "Photogrammetry", "Secure"],
  },
  {
    id: "zipline-p2",
    name: "Platform 2 (Zip)",
    manufacturer: "Zipline",
    country: "USA",
    useCase: "Delivery",
    year: 2025,
    cost: "Enterprise",
    status: "In Production",
    weight: 7700,
    flightTime: 24,
    maxSpeed: 113,
    range: 38,
    camera: "Tethered delivery droid + sense-and-avoid",
    description: "Autonomous delivery system that lowers a tethered droid for precise doorstep drops.",
    manufacturerUrl: "https://www.flyzipline.com",
    tags: ["Autonomous", "Delivery", "Tethered droid"],
  },
];
