export type BodyType =
  | "SUV"
  | "Compact SUV"
  | "Double Cab"
  | "Convertible"
  | "Sedan"
  | "Hatchback"
  | "Kei / Tall Wagon";
export type FuelType = "Hybrid" | "Petrol" | "Electric" | "Diesel";
export type TransmissionType =
  | "CVT"
  | "CVT Auto"
  | "e-CVT Auto"
  | "X-Tronic CVT"
  | "7-Speed CVT + Paddles"
  | "Automatic (e-Pedal)"
  | "Auto"
  | "Tiptronic"
  | "7-Speed Auto"
  | "6-Speed Auto (4WD)"
  | "8-Speed Auto (4WD)"
  | "5-Speed Manual"
  | "6-Speed Manual";
export type RegistrationStatus =
  | "Unregistered"
  | "Brand New"
  | "Registered - 1st Owner"
  | "Registered - 2nd Owner";

export interface Car {
  id: string;
  make:
    | "Toyota"
    | "Suzuki"
    | "Honda"
    | "Nissan"
    | "Daihatsu"
    | "Mitsubishi"
    | "Kia";
  model: string;
  trim: string;
  /** Year of Manufacture (YOM) */
  year: number;
  /** Year of Registration in Sri Lanka (if registered) */
  registeredYear?: string;
  /** Price in Sri Lankan Rupees (LKR) */
  price: number;
  /** Odometer reading in kilometers (km) */
  mileage: number;
  /** Engine capacity in cc (e.g. 660, 1000, 1500, 2400) or 0 for pure EV */
  engineCapacityCC: number;
  /** Formatted Engine Capacity (e.g., '1000cc Turbo', '660cc', '1500cc Hybrid', '40 kWh EV') */
  engineCapacity: string;
  registrationStatus: RegistrationStatus;
  bodyType: BodyType;
  fuelType: FuelType;
  transmission: TransmissionType;
  drivetrain: "2WD" | "4WD" | "AWD";
  exteriorColor: string;
  interiorColor: string;
  horsepower: number;
  fuelEconomy: string;
  auctionGradeOrSeries: string;
  chassisCode: string;
  stockNumber: string;
  badge?: string;
  description: string;
  features: string[];
  images: string[];
}

/** Deterministic locale-independent integer formatter with commas (prevents SSR vs Client hydration mismatch) */
export function formatNumber(n: number): string {
  const rounded = Math.round(n);
  const sign = rounded < 0 ? "-" : "";
  const absStr = Math.abs(rounded).toString();
  return sign + absStr.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** Format LKR price in millions (e.g. "Rs. 14.85M" or "Rs. 6.45M") */
export function formatLkrMillions(priceLkr: number): string {
  const millions = priceLkr / 1_000_000;
  const formatted = Number.isInteger(millions)
    ? millions.toFixed(1)
    : millions.toFixed(2).replace(/0$/, "");
  return `Rs. ${formatted}M`;
}

/** Format full LKR price with commas (e.g. "Rs. 14,850,000") */
export function formatLkrFull(priceLkr: number): string {
  return `Rs. ${formatNumber(priceLkr)}`;
}

export const cars: Car[] = [
  {
    id: "toyota-raize-z-turbo-2023",
    make: "Toyota",
    model: "Raize",
    trim: "Z Grade 1000cc Turbo (A200A)",
    year: 2023,
    registeredYear: "Unregistered",
    price: 15850000,
    mileage: 9400,
    engineCapacityCC: 1000,
    engineCapacity: "1000cc Turbo",
    registrationStatus: "Unregistered",
    bodyType: "SUV",
    fuelType: "Petrol",
    transmission: "CVT",
    drivetrain: "2WD",
    exteriorColor: "Shining White Pearl / Black Two-Tone",
    interiorColor: "Black Fabric with Red Piping",
    horsepower: 98,
    fuelEconomy: "18.6 km/L",
    auctionGradeOrSeries: "JAAI Grade 5 A/A",
    chassisCode: "A200A-0194821",
    stockNumber: "PR-SL-201",
    badge: "JAAI Grade 5",
    description:
      "Direct Japan import unregistered 2023 Toyota Raize Z Grade 1000cc Turbo. Equipped with Smart Assist adaptive cruise control, sequential LED turn signals, 9-inch Apple CarPlay display, and 360° Bird's Eye View camera.",
    features: [
      "1000cc 1KR-VET Intercooler Turbo Engine",
      "Sequential LED Headlights & DRLs",
      "360° 4-Way Surround View Camera",
      "Toyota Smart Assist III Safety Sense",
      "9-Inch Display Audio with Apple CarPlay",
      "17-Inch Z-Grade Machined Alloy Wheels",
      "Digital TFT Multi-Information Speedometer",
      "Heated Front Seats & Auto Climate Control",
    ],
    images: [
      "/cars/toyota-raize-1.jpg",
      "/cars/toyota-raize-2.jpg",
      "/cars/toyota-raize-3.jpg",
      "/cars/toyota-raize-4.jpg",
      "/cars/toyota-raize-5.jpg",
    ],
  },
  {
    id: "toyota-aqua-gr-sport-2023",
    make: "Toyota",
    model: "Aqua GR Sport",
    trim: "1.5L Hybrid (MXPK11)",
    year: 2023,
    registeredYear: "Unregistered",
    price: 13950000,
    mileage: 18500,
    engineCapacityCC: 1500,
    engineCapacity: "1500cc Hybrid",
    registrationStatus: "Unregistered",
    bodyType: "Hatchback",
    fuelType: "Hybrid",
    transmission: "e-CVT Auto",
    drivetrain: "2WD",
    exteriorColor: "Dark Gray Mica Metallic",
    interiorColor: "GR Suede & Leather Bucket Seats",
    horsepower: 116,
    fuelEconomy: "30 km/L",
    auctionGradeOrSeries: "JAAI Grade 5 A",
    chassisCode: "MXPK11-2148930",
    stockNumber: "PR-SL-202",
    badge: "GR Sport 30 km/L",
    description:
      "2023 Toyota Aqua GR Sport 1.5L Dynamic Force Hybrid featuring GR-tuned sport suspension, 17\" GR machined alloy wheels, GR suede & leather bucket seats, Toyota Safety Sense suite, 10.5\" HD display with Apple CarPlay, and Power+ drive mode.",
    features: [
      "1.5L Dynamic Force Hybrid",
      "GR-Tuned Sport Suspension",
      "17\" GR Machined Alloy Wheels",
      "GR Suede & Leather Bucket Seats",
      "Toyota Safety Sense Suite",
      "10.5\" HD Display + CarPlay",
      "Bi-Beam LED Headlamps",
      "Power+ Drive Mode & Smart Key",
    ],
    images: [
      "/cars/toyota-aqua-gr-sport-1.jpg",
      "/cars/toyota-aqua-gr-sport-2.jpg",
      "/cars/toyota-aqua-gr-sport-3.jpg",
      "/cars/toyota-aqua-gr-sport-4.jpg",
      "/cars/toyota-aqua-gr-sport-5.jpg",
    ],
  },
  {
    id: "toyota-hilux-revo-rocco-2022",
    make: "Toyota",
    model: "Hilux",
    trim: "Revo Rocco 2.8L 4WD Double Cab",
    year: 2022,
    registeredYear: "CBM-xxxx (2022)",
    price: 23500000,
    mileage: 34000,
    engineCapacityCC: 2800,
    engineCapacity: "2800cc Turbo Diesel",
    registrationStatus: "Registered - 1st Owner",
    bodyType: "Double Cab",
    fuelType: "Diesel",
    transmission: "6-Speed Auto (4WD)",
    drivetrain: "4WD",
    exteriorColor: "Emotional Red",
    interiorColor: "Black Leather & Suede Power Seats",
    horsepower: 204,
    fuelEconomy: "11.5 km/L",
    auctionGradeOrSeries: "CBM-xxxx • Revo Rocco 4WD",
    chassisCode: "GUN126R-0349182",
    stockNumber: "PR-SL-203",
    badge: "Revo Rocco 4WD",
    description:
      "2022 Toyota Hilux Revo Rocco 2.8L 4WD Double Cab in 1st-owner showroom condition. Powered by the 2.8L 1GD-FTV turbo diesel with 6-speed automatic 4WD, rear differential lock, Toyota Safety Sense suite, and 360° panoramic view camera.",
    features: [
      "2.8L 1GD-FTV Turbo Diesel",
      "Part-Time 4WD + Rear Diff Lock",
      "Toyota Safety Sense Suite",
      "360° Panoramic View Camera",
      "Bi-Beam LED Headlamps & DRLs",
      "Leather & Suede Power Seats",
      "Dual-Zone Climate Control",
      "18\" Rocco Two-Tone Alloys",
    ],
    images: [
      "/cars/toyota-hilux-1.jpg",
      "/cars/toyota-hilux-2.jpg",
      "/cars/toyota-hilux-3.jpg",
      "/cars/toyota-hilux-4.jpg",
      "/cars/toyota-hilux-5.jpg",
    ],
  },
  {
    id: "toyota-land-cruiser-250-2025",
    make: "Toyota",
    model: "Land Cruiser",
    trim: "250 VX 2.8L Turbo Diesel",
    year: 2025,
    registeredYear: "Brand New",
    price: 59000000,
    mileage: 0,
    engineCapacityCC: 2800,
    engineCapacity: "2800cc Turbo Diesel",
    registrationStatus: "Brand New",
    bodyType: "SUV",
    fuelType: "Diesel",
    transmission: "8-Speed Auto (4WD)",
    drivetrain: "4WD",
    exteriorColor: "Trail Dust / Grayscape Two-Tone",
    interiorColor: "Java Brown Perforated Leather 7-Seater",
    horsepower: 204,
    fuelEconomy: "10.5 km/L",
    auctionGradeOrSeries: "Brand New • 250 VX Spec",
    chassisCode: "GDJ250W-0018421",
    stockNumber: "PR-SL-204",
    badge: "Brand New 250 VX",
    description:
      "All-new 2025 Toyota Land Cruiser 250 VX powered by the 2.8L 1GD-FTV turbo diesel engine and 8-speed automatic full-time 4WD. Brand-new 0 km flagship SUV equipped with Toyota Safety Sense 3.0, 360° Panoramic View Monitor, heated & ventilated leather seats, and triple-beam LED headlamps.",
    features: [
      "2.8L 1GD-FTV Turbo Diesel",
      "Full-Time 4WD + Center Diff Lock",
      "Toyota Safety Sense 3.0",
      "360° Panoramic View Monitor",
      "Heated & Ventilated Leather Seats",
      "Triple-Beam LED Headlamps",
      "Tri-Zone Climate Control",
      "Power Tailgate & 7 Seats",
    ],
    images: [
      "/cars/toyota-land-cruiser-1.avif",
      "/cars/toyota-land-cruiser-2.avif",
      "/cars/toyota-land-cruiser-3.avif",
      "/cars/toyota-land-cruiser-4.avif",
      "/cars/toyota-land-cruiser-5.jpg",
    ],
  },
  {
    id: "suzuki-wagon-r-fz-hybrid-2023",
    make: "Suzuki",
    model: "Wagon R",
    trim: "Custom Z / FZ Hybrid Safety Package (MH55S)",
    year: 2023,
    registeredYear: "Unregistered",
    price: 8450000,
    mileage: 11800,
    engineCapacityCC: 660,
    engineCapacity: "660cc Hybrid",
    registrationStatus: "Unregistered",
    bodyType: "Kei / Tall Wagon",
    fuelType: "Hybrid",
    transmission: "CVT",
    drivetrain: "2WD",
    exteriorColor: "Pure White Pearl",
    interiorColor: "Black & Dark Navy Premium Cloth",
    horsepower: 52,
    fuelEconomy: "25.2 km/L",
    auctionGradeOrSeries: "JAAI Grade 5 A",
    chassisCode: "MH55S-920144",
    stockNumber: "PR-SL-205",
    badge: "Head-Up Display",
    description:
      "Sri Lanka's favorite family micro-hybrid. Unregistered 2023 Suzuki Wagon R FZ / Custom Z Hybrid with Dual Camera Brake Support, pop-up Head-Up Display (HUD), umbrella holder in rear doors, and exceptional fuel economy.",
    features: [
      "660cc R06A Mild Hybrid with ISG Motor Assist",
      "Dashboard Pop-Up Head-Up Display (HUD)",
      "Suzuki Safety Support Dual Camera Brake Support",
      "LED Projector Headlamps & Sport Front Grille",
      "Push Start, Smart Key & Auto Retractable Mirrors",
      "Built-In Rear Door Wet Umbrella Holders",
      "Heated Driver Seat & Automatic Climate Control",
      "14-Inch Factory Polished Alloy Wheels",
    ],
    images: [
      "/cars/suzuki-wagon-r-1.jpg",
      "/cars/suzuki-wagon-r-2.jpg",
      "/cars/suzuki-wagon-r-3.jpg",
      "/cars/suzuki-wagon-r-4.jpg",
      "/cars/suzuki-wagon-r-5.jpg",
    ],
  },
  {
    id: "suzuki-swift-1-2-glx-2022",
    make: "Suzuki",
    model: "Swift 1.2 GLX",
    trim: "1.2L Automatic",
    year: 2022,
    registeredYear: "CBM-xxxx (2022)",
    price: 7350000,
    mileage: 36000,
    engineCapacityCC: 1200,
    engineCapacity: "1200cc Petrol",
    registrationStatus: "Registered - 1st Owner",
    bodyType: "Hatchback",
    fuelType: "Petrol",
    transmission: "CVT Auto",
    drivetrain: "2WD",
    exteriorColor: "Fervent Red / Black Two-Tone Roof",
    interiorColor: "Black Sport Cloth & Leather Steering",
    horsepower: 83,
    fuelEconomy: "18.5 km/L",
    auctionGradeOrSeries: "CBM-xxxx • 1st Owner GLX",
    chassisCode: "ZC83S-512840",
    stockNumber: "PR-SL-206",
    badge: "1.2 GLX Auto",
    description:
      "2022 Suzuki Swift 1.2 GLX Automatic in 1st-owner showroom condition. Powered by the reliable 1.2L K12M petrol engine paired with a smooth CVT automatic transmission, LED projector headlamps, keyless push start, and 7-inch touchscreen reverse camera.",
    features: [
      "1.2L K12M Petrol + CVT Auto",
      "LED Projector Headlamps & DRLs",
      "Keyless Entry & Push Start",
      "Automatic Climate Control",
      "7\" Touchscreen + Reverse Camera",
      "Rear Parking Sensors",
      "ABS, EBD, ESP & Hill Hold",
      "15\" Machined Alloy Wheels",
    ],
    images: [
      "/cars/suzuki-swift-glx-1.jpg",
      "/cars/suzuki-swift-glx-2.jpg",
      "/cars/suzuki-swift-glx-3.webp",
      "/cars/suzuki-swift-glx-4.jpg",
    ],
  },
  {
    id: "suzuki-alto-works-2017",
    make: "Suzuki",
    model: "Alto Works",
    trim: "660cc Turbo (HA36S)",
    year: 2017,
    registeredYear: "CBE-xxxx (2018)",
    price: 6150000,
    mileage: 62000,
    engineCapacityCC: 660,
    engineCapacity: "660cc Turbo Petrol",
    registrationStatus: "Registered - 2nd Owner",
    bodyType: "Hatchback",
    fuelType: "Petrol",
    transmission: "5-Speed Manual",
    drivetrain: "2WD",
    exteriorColor: "Pure White Pearl",
    interiorColor: "Factory Recaro Black & Red Bucket Seats",
    horsepower: 64,
    fuelEconomy: "19.5 km/L",
    auctionGradeOrSeries: "CBE-xxxx • Factory Recaro Spec",
    chassisCode: "HA36S-204198",
    stockNumber: "PR-SL-207",
    badge: "660cc Turbo Manual",
    description:
      "2017 Suzuki Alto Works 660cc Turbo (HA36S) kei hot-hatch powered by the R06A intercooled turbo engine and 5-speed short-throw manual gearbox. Equipped with factory Recaro bucket seats, KYB sport-tuned suspension, and 15\" black Works alloys with red calipers.",
    features: [
      "660cc R06A Intercooled Turbo",
      "Factory Recaro Bucket Seats",
      "5-Speed Short-Throw Manual",
      "KYB Sport-Tuned Suspension",
      "15\" Black Works Alloys + Red Calipers",
      "Factory Boost Gauge Cluster",
      "HID Projector Headlamps",
      "Push Start & Smart Key",
    ],
    images: [
      "/cars/suzuki-alto-works-1.jpg",
      "/cars/suzuki-alto-works-2.jpg",
      "/cars/suzuki-alto-works-3.jpg",
      "/cars/suzuki-alto-works-4.jpg",
      "/cars/suzuki-alto-works-5.jpg",
    ],
  },
  {
    id: "honda-vezel-z-play-ehev-2024",
    make: "Honda",
    model: "Vezel",
    trim: "e:HEV PLaY Panoramic Roof (RV5)",
    year: 2024,
    registeredYear: "Unregistered",
    price: 21500000,
    mileage: 5200,
    engineCapacityCC: 1500,
    engineCapacity: "1500cc e:HEV",
    registrationStatus: "Unregistered",
    bodyType: "SUV",
    fuelType: "Hybrid",
    transmission: "CVT",
    drivetrain: "2WD",
    exteriorColor: "Platinum White Pearl",
    interiorColor: "Black Leather & Suede with Red Stitching",
    horsepower: 131,
    fuelEconomy: "24.8 km/L",
    auctionGradeOrSeries: "JAAI Grade 5 A/A",
    chassisCode: "RV5-1094821",
    stockNumber: "PR-SL-208",
    badge: "e:HEV PLaY Roof",
    description:
      "Top-of-the-range 2024 Honda Vezel e:HEV PLaY edition featuring the full-length Low-E panoramic glass roof, hands-free power tailgate, wireless charger, and Honda's ultra-smooth dual-motor e:HEV powertrain.",
    features: [
      "1500cc i-MMD Dual-Motor e:HEV Hybrid System",
      "Panoramic Low-E UV/IR-Cut Glass Roof",
      "Hands-Free Kick-Sensor Power Tailgate",
      "Honda SENSING 360° Safety Suite",
      "9-Inch Honda CONNECT Navigation + Wireless CarPlay",
      "18-Inch PLaY Exclusive Machined Alloy Wheels",
      "Wireless Qi Smartphone Charging Tray",
      "Breeze Diffusion Rear Air Vents & Heated Seats",
    ],
    images: [
      "/cars/honda-vezel-1.jpg",
      "/cars/honda-vezel-2.jpg",
      "/cars/honda-vezel-3.jpg",
      "/cars/honda-vezel-4.jpg",
      "/cars/honda-vezel-5.jpg",
    ],
  },
  {
    id: "honda-civic-type-r-fl5",
    make: "Honda",
    model: "Civic Type R (FL5)",
    trim: "2.0L VTEC Turbo",
    year: 2024,
    registeredYear: "Unregistered",
    price: 33500000,
    mileage: 4200,
    engineCapacityCC: 2000,
    engineCapacity: "2000cc Turbo Petrol",
    registrationStatus: "Unregistered",
    bodyType: "Hatchback",
    fuelType: "Petrol",
    transmission: "6-Speed Manual",
    drivetrain: "2WD",
    exteriorColor: "Championship White",
    interiorColor: "Type R Crimson Alcantara Bucket Seats",
    horsepower: 315,
    fuelEconomy: "11.5 km/L",
    auctionGradeOrSeries: "JAAI Grade 5 A/A",
    chassisCode: "FL5-1008492",
    stockNumber: "PR-SL-209",
    badge: "FL5 Track Spec",
    description:
      "Unregistered 2024 Honda Civic Type R (FL5) 2.0L VTEC Turbo in Championship White. Equipped with 6-Speed Manual with Rev-Match, Brembo 4-piston front calipers, Helical Limited-Slip Differential, +R Track Drive Mode, and Honda LogR telemetry.",
    features: [
      "2.0L VTEC Turbo (315+ hp)",
      "6-Speed Manual + Rev-Match",
      "Brembo 4-Piston Brakes",
      "Helical Limited-Slip Diff",
      "+R Track Drive Mode",
      "Triple-Outlet Active Exhaust",
      "Honda LogR Telemetry",
      "19\" Matte Black Alloys",
    ],
    images: [
      "/cars/honda-civic-type-r-1.webp",
      "/cars/honda-civic-type-r-2.webp",
      "/cars/honda-civic-type-r-3.webp",
      "/cars/honda-civic-type-r-4.webp",
      "/cars/honda-civic-type-r-5.webp",
    ],
  },
  {
    id: "nissan-navara-calibre-e-2021",
    make: "Nissan",
    model: "Navara Calibre E",
    trim: "2.5L Turbo Diesel",
    year: 2021,
    registeredYear: "CBM-xxxx (2021)",
    price: 18400000,
    mileage: 59000,
    engineCapacityCC: 2500,
    engineCapacity: "2500cc Turbo Diesel",
    registrationStatus: "Registered - 1st Owner",
    bodyType: "Double Cab",
    fuelType: "Diesel",
    transmission: "7-Speed Auto",
    drivetrain: "2WD",
    exteriorColor: "Pearl White",
    interiorColor: "Black Cloth & Comfort Trim",
    horsepower: 163,
    fuelEconomy: "11.5 km/L",
    auctionGradeOrSeries: "CBM-xxxx • Calibre E 4x2",
    chassisCode: "D23T-048291",
    stockNumber: "PR-SL-210",
    badge: "Calibre E 7-Auto",
    description:
      "2021 Nissan Navara Calibre E 2.5L Turbo Diesel double cab in 1st-owner showroom condition. Powered by the 2.5L YD25 VGS turbo diesel with 7-speed automatic manual-mode transmission, Calibre 4x2 high-rider chassis, and multi-link rear coil suspension.",
    features: [
      "2.5L YD25 VGS Turbo Diesel",
      "7-Speed Auto with Manual Mode",
      "Calibre 4x2 High-Rider Chassis",
      "Multi-Link Rear Coil Suspension",
      "8\" Touchscreen + CarPlay & Android Auto",
      "Reverse Camera & Parking Sensors",
      "Rear A/C Vents & Cruise Control",
      "17\" Alloy Wheels & Side Steps",
    ],
    images: [
      "/cars/nissan-navara-1.jpg",
      "/cars/nissan-navara-2.jpg",
      "/cars/nissan-navara-3.jpg",
      "/cars/nissan-navara-4.jpg",
      "/cars/nissan-navara-5.jpg",
    ],
  },
  {
    id: "nissan-kicks-epower-x-2021",
    make: "Nissan",
    model: "Kicks e-POWER",
    trim: "X Two-Tone Edition",
    year: 2021,
    registeredYear: "Unregistered",
    price: 13850000,
    mileage: 28000,
    engineCapacityCC: 1200,
    engineCapacity: "1200cc e-POWER Hybrid",
    registrationStatus: "Unregistered",
    bodyType: "Compact SUV",
    fuelType: "Hybrid",
    transmission: "Automatic (e-Pedal)",
    drivetrain: "2WD",
    exteriorColor: "Scarlet Ember Red",
    interiorColor: "Two-Tone Heated Leather Seats",
    horsepower: 129,
    fuelEconomy: "22.5 km/L",
    auctionGradeOrSeries: "JAAI Grade 4.5 A",
    chassisCode: "P15-048192",
    stockNumber: "PR-SL-211",
    badge: "e-POWER Two-Tone",
    description:
      "Unregistered 2021 Nissan Kicks e-POWER X Two-Tone Edition delivering 100% electric-motor-driven torque with 1.2L e-POWER range-extender efficiency. Equipped with e-Pedal one-pedal driving, ProPILOT & Intelligent Safety, 360° Around View Camera, and Smart Digital Rearview Mirror.",
    features: [
      "1.2L e-POWER Electric Motor Drive",
      "e-Pedal One-Pedal Driving",
      "ProPILOT & Intelligent Safety",
      "360° Around View Camera",
      "Smart Digital Rearview Mirror",
      "Two-Tone Heated Leather Seats",
      "LED Headlamps & Signature DRLs",
      "17\" Machined Alloy Wheels",
    ],
    images: [
      "/cars/nissan-kicks-1.jpg",
      "/cars/nissan-kicks-2.jpg",
      "/cars/nissan-kicks-3.jpg",
      "/cars/nissan-kicks-4.jpg",
      "/cars/nissan-kicks-5.jpg",
    ],
  },
  {
    id: "daihatsu-copen-gr-sport-2020",
    make: "Daihatsu",
    model: "Copen GR Sport",
    trim: "660cc Turbo Roadster (LA400K)",
    year: 2020,
    registeredYear: "Unregistered",
    price: 11450000,
    mileage: 24000,
    engineCapacityCC: 660,
    engineCapacity: "660cc Turbo",
    registrationStatus: "Unregistered",
    bodyType: "Convertible",
    fuelType: "Petrol",
    transmission: "7-Speed CVT + Paddles",
    drivetrain: "2WD",
    exteriorColor: "Pearl White III",
    interiorColor: "Factory Recaro GR Sport Seats",
    horsepower: 64,
    fuelEconomy: "19.5 km/L",
    auctionGradeOrSeries: "JAAI Grade 5 A",
    chassisCode: "LA400K-0049218",
    stockNumber: "PR-SL-212",
    badge: "GR Sport Roadster",
    description:
      "Unregistered 2020 Daihatsu Copen GR Sport (LA400K) 660cc Turbo Roadster with an electric retractable hardtop. Tuned by TOYOTA GAZOO Racing with KYB GR-tuned suspension & bracing, factory Recaro GR Sport seats, 16\" matte gray BBS forged wheels, and MOMO steering wheel with 7-speed paddle shifters.",
    features: [
      "660cc KF-VET Intercooled Turbo",
      "Electric Retractable Hardtop",
      "Factory Recaro GR Sport Seats",
      "16\" Matte Gray BBS Forged Wheels",
      "KYB GR-Tuned Suspension & Bracing",
      "MOMO Steering Wheel + Paddle Shifters",
      "Bi-Angle LED Headlamps",
      "Push Start & Smart Key",
    ],
    images: [
      "/cars/daihatsu-copen-1.jpg",
      "/cars/daihatsu-copen-2.jpg",
      "/cars/daihatsu-copen-3.jpg",
      "/cars/daihatsu-copen-4.jpg",
      "/cars/daihatsu-copen-5.jpg",
    ],
  },
  {
    id: "mitsubishi-montero-sport-gls-2020",
    make: "Mitsubishi",
    model: "Montero Sport",
    trim: "2.4L MIVEC Turbo Diesel 4WD 7-Seater",
    year: 2020,
    registeredYear: "CBL-xxxx (2020)",
    price: 34500000,
    mileage: 39200,
    engineCapacityCC: 2400,
    engineCapacity: "2400cc Turbo Diesel",
    registrationStatus: "Registered - 1st Owner",
    bodyType: "SUV",
    fuelType: "Diesel",
    transmission: "Tiptronic",
    drivetrain: "4WD",
    exteriorColor: "Graphite Gray Metallic",
    interiorColor: "Beige Leather 7-Seater",
    horsepower: 181,
    fuelEconomy: "12.8 km/L",
    auctionGradeOrSeries: "CBL-xxxx • United Motors Imported",
    chassisCode: "KR1W-0094812",
    stockNumber: "PR-SL-213",
    badge: "Super Select 4WD-II",
    description:
      "Brand-new imported and maintained by United Motors Lanka PLC. Powered by the legendary 2.4L MIVEC intercooled turbo diesel with 8-speed automatic paddle shift and Super Select 4WD-II off-road terrain modes.",
    features: [
      "2400cc 4N15 MIVEC Intercooled Turbo Diesel (430 Nm)",
      "8-Speed Automatic with Alloy Paddle Shifters",
      "Super Select 4WD-II with Rear Differential Lock",
      "7-Seater Full Black Leather with Power Front Seats",
      "360° Multi-Around View Camera & Blind Spot Warning",
      "Power Tailgate & Dual-Zone Roof A/C Vents",
      "8-Inch Smartphone-Link Display & Digital Cluster",
      "18-Inch Two-Tone Six-Spoke Alloy Wheels",
    ],
    images: [
      "/cars/mitsubishi-montero-sport-1.webp",
      "/cars/mitsubishi-montero-sport-2.webp",
      "/cars/mitsubishi-montero-sport-3.webp",
      "/cars/mitsubishi-montero-sport-4.webp",
      "/cars/mitsubishi-montero-sport-5.webp",
    ],
  },
  {
    id: "kia-sonet-gt-line-turbo-2024",
    make: "Kia",
    model: "Sonet",
    trim: "GTX+ 1000cc T-GDi 7-DCT",
    year: 2024,
    registeredYear: "Brand New",
    price: 16200000,
    mileage: 450,
    engineCapacityCC: 1000,
    engineCapacity: "1000cc Turbo",
    registrationStatus: "Brand New",
    bodyType: "SUV",
    fuelType: "Petrol",
    transmission: "Tiptronic",
    drivetrain: "2WD",
    exteriorColor: "Glacier White Pearl / Aurora Black Pearl",
    interiorColor: "Black Leatherette with GT-Line Red Stitching",
    horsepower: 120,
    fuelEconomy: "18.2 km/L",
    auctionGradeOrSeries: "Brand New • 0 Owners",
    chassisCode: "KIA-SNT-2024-981",
    stockNumber: "PR-SL-214",
    badge: "Brand New GT-Line",
    description:
      "Brand-new 2024 Kia Sonet GTX+ 1.0L Turbo GDi with 7-speed dual-clutch transmission. Features ventilated front seats, electric sunroof, Bose 7-speaker sound system with LED sound mood lighting, and 360° camera.",
    features: [
      "1000cc Smartstream T-GDi Turbo + 7-Speed DCT",
      "Ventilated Driver & Front Passenger Leather Seats",
      "Electric Single-Pane Glass Sunroof",
      "BOSE Premium 7-Speaker Audio with Subwoofer",
      "Dual 10.25-Inch HD Touchscreen & Digital Cluster",
      "ADAS Level 1 (Lane Keep, Forward Collision Avoidance)",
      "Smart Pure Air Purifier with Virus Protection",
      "16-Inch Crystal-Cut Sport Alloy Wheels",
    ],
    images: [
      "/cars/kia-sonet-1.jpg",
      "/cars/kia-sonet-2.jpg",
      "/cars/kia-sonet-3.jpg",
      "/cars/kia-sonet-4.jpg",
    ],
  },
];

export const MAKES = [
  "Toyota",
  "Suzuki",
  "Honda",
  "Nissan",
  "Daihatsu",
  "Mitsubishi",
  "Kia",
] as const;

export const BODY_TYPES: BodyType[] = [
  "SUV",
  "Compact SUV",
  "Double Cab",
  "Convertible",
  "Hatchback",
  "Sedan",
  "Kei / Tall Wagon",
];

export const FUEL_TYPES: FuelType[] = ["Hybrid", "Petrol", "Electric", "Diesel"];

export const TRANSMISSIONS: TransmissionType[] = [
  "CVT",
  "CVT Auto",
  "e-CVT Auto",
  "X-Tronic CVT",
  "7-Speed CVT + Paddles",
  "Automatic (e-Pedal)",
  "Auto",
  "Tiptronic",
  "7-Speed Auto",
  "6-Speed Auto (4WD)",
  "8-Speed Auto (4WD)",
  "5-Speed Manual",
  "6-Speed Manual",
];

export const REGISTRATION_STATUSES: RegistrationStatus[] = [
  "Unregistered",
  "Brand New",
  "Registered - 1st Owner",
  "Registered - 2nd Owner",
];
