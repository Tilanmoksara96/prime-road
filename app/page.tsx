"use client";

import React, { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  HeroAutomotiveBackdrop,
  SectionAutomotiveCornerAccents,
} from "@/components/AutomotiveBackgroundAccents";
import AnimatedCounter from "@/components/AnimatedCounter";
import ScrollReveal from "@/components/ScrollReveal";
import {
  SiToyota,
  SiSuzuki,
  SiHonda,
  SiNissan,
  SiMitsubishi,
  SiKia,
} from "react-icons/si";
import {
  cars,
  MAKES,
  BODY_TYPES,
  FUEL_TYPES,
  TRANSMISSIONS,
  REGISTRATION_STATUSES,
  formatLkrMillions,
  formatLkrFull,
  Car,
} from "@/data/cars";
import {
  Search,
  Mail,
  SlidersHorizontal,
  Fuel,
  Gauge,
  Settings2,
  ArrowUpRight,
  RotateCcw,
  ShieldCheck,
  Zap,
  ArrowUpDown,
  CarFront,
  BadgeDollarSign,
  LayoutGrid,
  MessageCircle,
  Cpu,
} from "lucide-react";

type SortOption = "newest" | "price-asc" | "price-desc" | "mileage-asc";

const AUTO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const REVERSE_EASE: [number, number, number, number] = [0.55, 0.055, 0.675, 0.19];

export interface WheelPosition {
  left: string;
  bottom: string;
  size: string;
  bgSize: string;
  bgPos: string;
}

export interface BrandHeroCarInfo {
  image: string;
  modelBadge: string;
  tagline: string;
  specHighlight: string;
  wheelPosition: WheelPosition;
}

const BRAND_HERO_CARS: Record<string, BrandHeroCarInfo> = {
  All: {
    image: "/cars/Toyota.jpg",
    modelBadge: "PRIME ROAD COLOMBO SHOWROOM",
    tagline:
      "14 JAAI Certified Unregistered & 1st-Owner Vehicles Ready in Sri Lanka",
    specHighlight: "Leasing from 13.5% p.a. • Direct Japan & Agent Imports",
    wheelPosition: {
      left: "31.35%",
      bottom: "12.70%",
      size: "16.80%",
      bgSize: "595.35% 356.98%",
      bgPos: "37.68% 82.35%",
    },
  },
  Toyota: {
    image: "/cars/Toyota.jpg",
    modelBadge: "TOYOTA RAIZE Z TURBO & LAND CRUISER 250",
    tagline: "Sri Lanka's #1 Resale Value • Raize Z, Aqua GR Sport, Hilux Rocco & Land Cruiser",
    specHighlight: "1000cc Turbo to 2800cc 4WD • JAAI Grade 5 Certified",
    wheelPosition: {
      left: "31.35%",
      bottom: "12.70%",
      size: "16.80%",
      bgSize: "595.35% 356.98%",
      bgPos: "37.68% 82.35%",
    },
  },
  Suzuki: {
    image: "/cars/Suzuki.jpg",
    modelBadge: "SUZUKI WAGON R FZ HYBRID & SWIFT 1.2 GLX",
    tagline: "Maximum Islandwide Fuel Efficiency • Wagon R Custom Z, Swift 1.2 GLX & Alto Works",
    specHighlight: "Up to 27.7 km/L • Dual Camera Safety Support",
    wheelPosition: {
      left: "34.77%",
      bottom: "10.42%",
      size: "16.02%",
      bgSize: "624.39% 374.39%",
      bgPos: "41.40% 85.78%",
    },
  },
  Honda: {
    image: "/cars/Honda.jpg",
    modelBadge: "2024 HONDA VEZEL e:HEV PLaY & CIVIC TYPE R (FL5)",
    tagline:
      "Dual-Motor e:HEV Hybrid Crossover & 315+ HP VTEC Turbo Track Flagship",
    specHighlight: "1500cc e:HEV & 2000cc Turbo • Honda SENSING",
    wheelPosition: {
      left: "39.26%",
      bottom: "16.61%",
      size: "16.41%",
      bgSize: "609.52% 365.48%",
      bgPos: "46.96% 77.13%",
    },
  },
  Nissan: {
    image: "/cars/Nissan.jpg",
    modelBadge: "NISSAN NAVARA CALIBRE E & KICKS e-POWER",
    tagline: "2.5L Turbo Diesel Double Cabs & e-POWER Compact SUVs",
    specHighlight: "2500cc YD25 Turbo Diesel • Multi-Link Rear Suspension",
    wheelPosition: {
      left: "34.28%",
      bottom: "14.17%",
      size: "15.82%",
      bgSize: "632.10% 379.01%",
      bgPos: "40.72% 80.75%",
    },
  },
  Daihatsu: {
    image: "/cars/Daihatsu.jpg",
    modelBadge: "2020 DAIHATSU COPEN GR SPORT",
    tagline: "660cc Turbo Roadster • Electric Hardtop, Recaro & BBS Forged",
    specHighlight: "660cc KF-VET Turbo • KYB GR-Tuned Suspension",
    wheelPosition: {
      left: "30.57%",
      bottom: "15.96%",
      size: "15.43%",
      bgSize: "648.10% 388.61%",
      bgPos: "36.14% 78.51%",
    },
  },
  Mitsubishi: {
    image: "/cars/Mitsubishi.jpg",
    modelBadge: "MITSUBISHI MONTERO SPORT 2.4L MIVEC 4WD",
    tagline: "Commanding 7-Seater Luxury SUV with Super Select 4WD-II",
    specHighlight: "2400cc Turbo Diesel • 8-Speed Paddle Shift",
    wheelPosition: {
      left: "32.03%",
      bottom: "14.33%",
      size: "16.41%",
      bgSize: "609.52% 365.48%",
      bgPos: "38.32% 80.27%",
    },
  },
  Kia: {
    image: "/cars/Kia.jpg",
    modelBadge: "2024 KIA SONET GTX+ 1.0L TURBO",
    tagline: "Brand-New GT-Line Compact SUV with Sunroof, Ventilated Seats & BOSE Audio",
    specHighlight: "1000cc T-GDi • 7-Speed DCT • 0 km Brand New",
    wheelPosition: {
      left: "35.55%",
      bottom: "10.75%",
      size: "14.84%",
      bgSize: "673.68% 403.95%",
      bgPos: "41.74% 85.71%",
    },
  },
};

function DaihatsuVectorIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="12"
        cy="12"
        rx="10.5"
        ry="7"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M6.5 15.5V8.5H12.2C15.2 8.5 17.5 9.9 17.5 12C17.5 14.1 15.2 15.5 12.2 15.5H6.5ZM9.2 13.5H12C13.7 13.5 14.8 12.9 14.8 12C14.8 11.1 13.7 10.5 12 10.5H9.2V13.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

const BRAND_LOGOS = [
  { name: "All", Icon: LayoutGrid },
  { name: "Toyota", Icon: SiToyota },
  { name: "Suzuki", Icon: SiSuzuki },
  { name: "Honda", Icon: SiHonda },
  { name: "Nissan", Icon: SiNissan },
  { name: "Daihatsu", Icon: DaihatsuVectorIcon },
  { name: "Mitsubishi", Icon: SiMitsubishi },
  { name: "Kia", Icon: SiKia },
];

export default function HomePage() {
  // 1. Shared Brand State (selectedBrand) passed down to both Hero and Showroom Inventory section
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const [selectedModel, setSelectedModel] = useState<string>("All");
  const [selectedRegistration, setSelectedRegistration] =
    useState<string>("All");
  const [selectedBodyType, setSelectedBodyType] = useState<string>("All");
  const [selectedFuelType, setSelectedFuelType] = useState<string>("All");
  const [selectedTransmission, setSelectedTransmission] =
    useState<string>("All");
  /** Max Price in Sri Lankan Rupees (LKR), default 70,000,000 (Rs. 70M = Any Price) */
  const [maxPrice, setMaxPrice] = useState<number>(70000000);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [hoveredBrand, setHoveredBrand] = useState<string | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBgY = useTransform(heroScrollProgress, [0, 1], [0, -32]);
  const heroCarY = useTransform(heroScrollProgress, [0, 1], [0, 44]);

  // Sync Brand change across Hero Car, Hero Search Box, and Showroom Inventory
  const handleSelectBrand = (brand: string) => {
    setSelectedBrand(brand);
    setSelectedModel("All");
  };

  // Available models filtered dynamically by selectedBrand in the Hero box
  const availableHeroModels = useMemo(() => {
    const source =
      selectedBrand === "All"
        ? cars
        : cars.filter((c) => c.make === selectedBrand);
    return Array.from(new Set(source.map((c) => c.model))).sort();
  }, [selectedBrand]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const invSection = document.getElementById("inventory");
    if (invSection) {
      invSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const resetFilters = () => {
    setSelectedBrand("All");
    setSelectedModel("All");
    setSelectedRegistration("All");
    setSelectedBodyType("All");
    setSelectedFuelType("All");
    setSelectedTransmission("All");
    setMaxPrice(70000000);
    setSearchQuery("");
    setSortBy("newest");
  };

  const filteredAndSortedCars = useMemo(() => {
    return cars
      .filter((car) => {
        if (selectedBrand !== "All" && car.make !== selectedBrand) return false;
        if (selectedModel !== "All" && car.model !== selectedModel)
          return false;
        if (
          selectedRegistration !== "All" &&
          car.registrationStatus !== selectedRegistration
        )
          return false;
        if (selectedBodyType !== "All" && car.bodyType !== selectedBodyType)
          return false;
        if (selectedFuelType !== "All" && car.fuelType !== selectedFuelType)
          return false;
        if (
          selectedTransmission !== "All" &&
          car.transmission !== selectedTransmission
        )
          return false;
        if (car.price > maxPrice) return false;
        if (searchQuery.trim() !== "") {
          const q = searchQuery.toLowerCase();
          const matchText =
            `${car.year} ${car.make} ${car.model} ${car.trim} ${car.engineCapacity} ${car.registrationStatus} ${car.bodyType} ${car.fuelType}`.toLowerCase();
          if (!matchText.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "mileage-asc") return a.mileage - b.mileage;
        if (b.year !== a.year) return b.year - a.year;
        return a.mileage - b.mileage;
      });
  }, [
    selectedBrand,
    selectedModel,
    selectedRegistration,
    selectedBodyType,
    selectedFuelType,
    selectedTransmission,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const activeFilterCount = [
    selectedBrand !== "All",
    selectedModel !== "All",
    selectedRegistration !== "All",
    selectedBodyType !== "All",
    selectedFuelType !== "All",
    selectedTransmission !== "All",
    maxPrice < 70000000,
    searchQuery.trim() !== "",
  ].filter(Boolean).length;

  const activeHeroCar =
    BRAND_HERO_CARS[selectedBrand] || BRAND_HERO_CARS["All"];

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#FFFFFF]">
      {/* HERO SECTION WITH SRI LANKAN BRAND CAR SWITCHER & LKR QUICK SEARCH */}
      <section
        id="hero-search"
        ref={heroRef}
        className="relative overflow-hidden bg-[#0B0D10] pt-10 pb-14 lg:pt-16 lg:pb-16"
      >
        <motion.div
          style={{ y: heroBgY }}
          aria-hidden="true"
          className="pointer-events-none"
        >
          <HeroAutomotiveBackdrop />
        </motion.div>

        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 relative z-20">
          {/* Resolution-Adaptive 12-Column Hero Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6 min-h-[420px] xl:min-h-[480px]">
            {/* LEFT COLUMN (6-7 cols on lg+, z-10): Fluid clamp() Michroma Headline + Responsive Search Card */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.14,
                  },
                },
              }}
              className="lg:col-span-6 xl:col-span-6 space-y-7 sm:space-y-9 relative z-10"
            >
              {/* Two-Line Fluid Michroma Headline using CSS clamp() */}
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.75, ease: AUTO_EASE },
                  },
                }}
                className="font-logo text-[clamp(1.85rem,3.6vw,3.5rem)] leading-[1.15] tracking-tight"
              >
                <span className="block">
                  <span className="text-[#FFFFFF]">Drive </span>
                  <span className="text-[#DC2626]">Your Dream</span>
                </span>
                <span className="block mt-1.5">
                  <span className="text-[#DC2626]">Car </span>
                  <span className="text-[#FFFFFF]">Home Today</span>
                </span>
              </motion.h1>

              {/* Floating #18181B Search Filter Card (Responsive: grid-cols-1 sm:grid-cols-2 lg:flex) */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 32 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: AUTO_EASE },
                  },
                }}
              >
                <search className="w-full max-w-[660px]">
                  <form
                    onSubmit={handleHeroSearch}
                    aria-label="Quick Sri Lankan vehicle search filter"
                    className="bg-[#18181B]/95 backdrop-blur-md rounded-xl shadow-2xl border border-[#9CA3AF]/20 p-4 sm:p-5 lg:p-6 font-sans space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-end gap-3.5">
                      {/* Select 1: Brand */}
                      <div className="lg:flex-1 min-w-0">
                        <label
                          htmlFor="hero-brand"
                          className="block text-xs font-medium text-[#9CA3AF] mb-1.5"
                        >
                          Brand
                        </label>
                        <select
                          id="hero-brand"
                          name="brand"
                          value={selectedBrand}
                          onChange={(e) => handleSelectBrand(e.target.value)}
                          className="w-full h-11 min-h-[44px] px-3 py-[11px] leading-5 rounded-lg bg-[#0B0D10] text-[#FFFFFF] border border-[#9CA3AF]/30 text-sm font-medium focus:outline-none focus:border-[#DC2626] cursor-pointer"
                        >
                          <option value="All">All Brands</option>
                          {MAKES.map((make) => (
                            <option key={make} value={make}>
                              {make}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Select 2: Model */}
                      <div className="lg:flex-1 min-w-0">
                        <label
                          htmlFor="hero-model"
                          className="block text-xs font-medium text-[#9CA3AF] mb-1.5"
                        >
                          Model
                        </label>
                        <select
                          id="hero-model"
                          name="model"
                          value={selectedModel}
                          onChange={(e) => setSelectedModel(e.target.value)}
                          className="w-full h-11 min-h-[44px] px-3 py-[11px] leading-5 rounded-lg bg-[#0B0D10] text-[#FFFFFF] border border-[#9CA3AF]/30 text-sm font-medium focus:outline-none focus:border-[#DC2626] cursor-pointer"
                        >
                          <option value="All">All Models</option>
                          {availableHeroModels.map((model) => (
                            <option key={model} value={model}>
                              {model}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Select 3: Max Price (LKR) */}
                      <div className="lg:flex-1 min-w-0">
                        <label
                          htmlFor="hero-price"
                          className="block text-xs font-medium text-[#9CA3AF] mb-1.5"
                        >
                          Max Price (LKR)
                        </label>
                        <select
                          id="hero-price"
                          name="price"
                          value={maxPrice}
                          onChange={(e) => setMaxPrice(Number(e.target.value))}
                          className="w-full h-11 min-h-[44px] px-3 py-[11px] leading-5 rounded-lg bg-[#0B0D10] text-[#FFFFFF] border border-[#9CA3AF]/30 text-sm font-medium focus:outline-none focus:border-[#DC2626] cursor-pointer"
                        >
                          <option value={70000000}>Any Price</option>
                          <option value={8000000}>Under Rs. 8M</option>
                          <option value={12000000}>Under Rs. 12M</option>
                          <option value={18000000}>Under Rs. 18M</option>
                          <option value={25000000}>Under Rs. 25M</option>
                        </select>
                      </div>

                      {/* Primary Search Button */}
                      <div className="lg:shrink-0">
                        <button
                          type="submit"
                          className="w-full lg:w-auto h-11 min-h-[44px] px-6 rounded-lg bg-[#DC2626] hover:bg-[#DC2626]/90 text-[#FFFFFF] font-sans text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#DC2626]/25 transition-all cursor-pointer whitespace-nowrap"
                        >
                          <span>Search</span>
                          <Search className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Bottom row inside card: active Sri Lankan inventory count + Outlined REQUEST A CAR button */}
                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-xs font-sans text-[#9CA3AF]">
                        Colombo Stock:{" "}
                        <strong className="text-[#FFFFFF]">
                          {selectedBrand === "All"
                            ? `All ${cars.length} Showroom Vehicles`
                            : `${selectedBrand} (${filteredAndSortedCars.length} Available)`}
                        </strong>
                      </span>
                      <Link
                        href="/sell-trade"
                        className="w-full sm:w-auto min-h-[40px] inline-flex items-center justify-center gap-2.5 px-4 py-2 rounded-lg border border-[#9CA3AF]/40 text-[#9CA3AF] hover:border-[#DC2626] hover:text-[#FFFFFF] font-sans text-xs font-semibold uppercase tracking-wider transition-all"
                      >
                        <span>REQUEST A CAR</span>
                        <Mail className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </form>
                </search>
              </motion.div>
            </motion.div>

            {/* RIGHT COLUMN (6 cols on lg+): Model Badge stacked ABOVE right-flush Car Cutout (w-[92%] ml-auto on mobile/tablet, lg:w-[48vw] xl:w-[45vw] max-w-[850px] on desktop) */}
            <motion.div
              style={{ y: heroCarY }}
              className="lg:col-span-6 flex flex-col items-end gap-4 relative z-10 -mr-4 sm:-mr-6 lg:-mr-12 2xl:-mr-[calc((100vw-1440px)/2+3rem)]"
            >
              {/* Flagship Model Badge Pill positioned cleanly above the car */}
              <div className="mr-4 sm:mr-6 lg:mr-12 2xl:mr-[calc((100vw-1440px)/2+3rem)] bg-[#18181B]/90 backdrop-blur-md border border-[#9CA3AF]/25 rounded-xl px-4 py-2.5 shadow-2xl text-right max-w-sm">
                <div className="inline-flex items-center gap-2 text-[10px] font-logo uppercase tracking-wider text-[#DC2626]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] animate-pulse" />
                  {activeHeroCar.modelBadge}
                </div>
                <p className="text-[11px] font-sans text-[#FFFFFF] font-semibold mt-0.5">
                  {activeHeroCar.specHighlight}
                </p>
              </div>

              {/* Animated Car Image Container flush against the right edge (exact 1024/614 aspect ratio locks wheel overlay to tire) */}
              <div className="relative w-[92%] ml-auto lg:w-[48vw] xl:w-[45vw] max-w-[850px] aspect-[1024/614] flex items-center justify-end overflow-hidden">
                {/* Persistent #DC2626 ambient backlight & underglow */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.1, delay: 0.15, ease: AUTO_EASE }}
                  className="absolute top-1/2 right-8 -translate-y-1/2 w-[380px] h-[240px] rounded-full bg-[#DC2626]/20 blur-3xl pointer-events-none z-0"
                />
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.0, delay: 0.25, ease: AUTO_EASE }}
                  className="absolute bottom-2 right-6 w-3/5 h-12 rounded-full bg-[#DC2626]/35 blur-3xl pointer-events-none z-10"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedBrand}
                    initial={{ x: 260, opacity: 0 }}
                    animate={{
                      x: 0,
                      opacity: 1,
                      transition: { duration: 0.75, ease: AUTO_EASE },
                    }}
                    exit={{
                      x: 260,
                      opacity: 0,
                      transition: { duration: 0.55, ease: REVERSE_EASE },
                    }}
                    className="relative w-full h-full flex items-center justify-end"
                  >
                    {/* Crimson Headlight Beam Flare as the car comes to a stop */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{
                        opacity: [0, 0.85, 0.25],
                        scale: [0.6, 1.15, 1],
                      }}
                      transition={{
                        duration: 0.85,
                        delay: 0.35,
                        ease: AUTO_EASE,
                      }}
                      className="absolute left-[4%] top-[34%] w-28 h-14 rounded-full bg-gradient-to-l from-[#DC2626]/50 via-[#FFFFFF]/35 to-transparent blur-xl pointer-events-none z-20"
                    />

                    {/* Main Vehicle Studio Cutout */}
                    <img
                      src={activeHeroCar.image}
                      alt={`${selectedBrand} Sri Lanka hero vehicle: ${activeHeroCar.modelBadge}`}
                      className="relative z-10 w-full h-full object-fill select-none"
                    />

                    {/* Synchronized Rotating Alloy Wheel Layer (percentage-locked onto the front tire) */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ rotate: 720 }}
                      animate={{
                        rotate: 0,
                        transition: { duration: 0.75, ease: AUTO_EASE },
                      }}
                      exit={{
                        rotate: 720,
                        transition: { duration: 0.55, ease: REVERSE_EASE },
                      }}
                      style={{
                        left: activeHeroCar.wheelPosition.left,
                        bottom: activeHeroCar.wheelPosition.bottom,
                        width: activeHeroCar.wheelPosition.size,
                        backgroundImage: `url(${activeHeroCar.image})`,
                        backgroundSize: activeHeroCar.wheelPosition.bgSize,
                        backgroundPosition: activeHeroCar.wheelPosition.bgPos,
                        backgroundRepeat: "no-repeat",
                      }}
                      className="absolute aspect-square rounded-full overflow-hidden z-20 pointer-events-none shadow-[inset_0_0_6px_rgba(11,13,16,0.75)]"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Subtle left-edge #0B0D10 gradient fade */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0B0D10] to-transparent pointer-events-none z-30"
                />
              </div>
            </motion.div>
          </div>

          {/* INTERACTIVE SRI LANKAN BRAND LOGOS STRIP ('BRANDS WE HAVE') */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: AUTO_EASE }}
            className="mt-12 sm:mt-16 pt-6 sm:pt-8 text-center relative z-30"
          >
            <div className="hairline-divider mb-8" />
            <p className="font-sans uppercase text-[#9CA3AF] tracking-widest text-xs font-semibold">
              BRANDS WE HAVE
            </p>

            <div className="mt-6 grid grid-cols-3 sm:grid-cols-4 lg:flex lg:items-center lg:justify-between gap-2 sm:gap-4 max-w-5xl mx-auto">
              {BRAND_LOGOS.map(({ name, Icon }) => {
                const isSelected = selectedBrand === name;
                const isHovered = hoveredBrand === name;
                const isActiveOrHovered = isSelected || isHovered;

                return (
                  <motion.button
                    key={name}
                    type="button"
                    onMouseEnter={() => setHoveredBrand(name)}
                    onMouseLeave={() => setHoveredBrand(null)}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.25, ease: AUTO_EASE }}
                    onClick={() => handleSelectBrand(name)}
                    aria-pressed={isSelected}
                    aria-label={
                      name === "All"
                        ? "Show all Sri Lankan brands"
                        : `Select ${name} hero car and showroom inventory`
                    }
                    className={`group relative px-4 pt-3 pb-3.5 rounded-xl flex flex-col items-center gap-2 cursor-pointer transition-colors border ${
                      isSelected
                        ? "bg-[#18181B] border-[#9CA3AF]/30 text-[#FFFFFF] shadow-lg"
                        : "bg-transparent border-transparent text-[#9CA3AF] hover:text-[#FFFFFF] hover:bg-[#18181B]/60"
                    }`}
                  >
                    <div
                      className={`transition-transform duration-200 ${
                        isActiveOrHovered ? "scale-110" : "scale-100"
                      }`}
                    >
                      <Icon className="w-8 h-8 sm:w-9 sm:h-9" />
                    </div>
                    <span className="font-sans text-[11px] font-semibold tracking-wider uppercase">
                      {name === "All" ? "All Brands" : name}
                    </span>

                    {/* Glowing #DC2626 bottom indicator bar */}
                    <span
                      className={`h-[2.5px] rounded-full bg-[#DC2626] shadow-[0_0_10px_#DC2626] transition-all duration-200 ${
                        isActiveOrHovered ? "w-9 opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Subtle #9CA3AF Hairline Section Divider between Hero and Inventory */}
      <div className="hairline-divider" />

      {/* FILTERED SRI LANKAN SHOWROOM SECTION ('CURRENT SHOWROOM CARS') */}
      <section
        id="inventory"
        className="relative overflow-hidden bg-telemetry-grid"
      >
        <SectionAutomotiveCornerAccents />
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-14">
          {/* Dynamic Michroma Section Header + 'Show All Brands' Button when filtered */}
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#9CA3AF]/20">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-logo text-[clamp(1.2rem,2.2vw,1.75rem)] leading-tight text-[#FFFFFF] uppercase tracking-wide">
                  {selectedBrand === "All"
                    ? "ALL SHOWROOM VEHICLES"
                    : `CURRENT SHOWROOM — ${selectedBrand.toUpperCase()}`}
                </h2>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#18181B] border border-[#9CA3AF]/20 text-[#DC2626]">
                  {filteredAndSortedCars.length} of {cars.length} Vehicles
                </span>
                {selectedBrand !== "All" && (
                  <button
                    type="button"
                    onClick={() => handleSelectBrand("All")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#18181B] hover:bg-[#DC2626] text-[#FFFFFF] border border-[#9CA3AF]/30 hover:border-[#DC2626] font-sans text-xs font-semibold transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Show All Brands
                  </button>
                )}
              </div>
              <p className="text-sm text-[#9CA3AF] mt-1.5">
                {selectedBrand === "All"
                  ? "Inspect 14 JAAI-certified unregistered & 1st-owner vehicles in Colombo with flexible LKR leasing facilities."
                  : `Showing certified ${selectedBrand} vehicles ready for inspection & test drive at Prime Road Colombo.`}
              </p>
            </div>

            {/* Search input + Sort dropdown */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  id="inventory-keyword-search"
                  name="q"
                  aria-label="Search inventory by model, cc, or registration status"
                  placeholder="Search Raize, Wagon R, 1000cc..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#18181B] border border-[#9CA3AF]/30 text-sm text-[#FFFFFF] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#DC2626]"
                />
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-select"
                  className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF] flex items-center gap-1"
                >
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#DC2626]" />
                  Sort:
                </label>
                <select
                  id="sort-select"
                  name="sortBy"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-11 px-3.5 py-[11px] leading-5 rounded-xl bg-[#18181B] border border-[#9CA3AF]/30 text-sm font-semibold text-[#FFFFFF] focus:outline-none focus:border-[#DC2626] cursor-pointer"
                >
                  <option value="newest">Newest YOM First</option>
                  <option value="price-asc">Price (LKR): Low to High</option>
                  <option value="price-desc">Price (LKR): High to Low</option>
                  <option value="mileage-asc">Lowest Mileage (km)</option>
                </select>
              </div>
            </div>
            </div>
          </ScrollReveal>

          {/* Main 2-Column Layout: Live Filter Sidebar + Vehicle Cards Grid */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LIVE FILTER SIDEBAR */}
            <aside className="lg:col-span-3 bg-[#18181B] rounded-2xl border border-[#9CA3AF]/20 p-5 shadow-lg lg:sticky lg:top-24 space-y-6">
              <div className="flex items-center justify-between border-b border-[#9CA3AF]/15 pb-4">
                <div className="flex items-center gap-2 font-bold text-[#FFFFFF]">
                  <SlidersHorizontal className="w-4 h-4 text-[#DC2626]" />
                  <span>Showroom Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="w-5 h-5 rounded-full bg-[#DC2626] text-[#FFFFFF] text-xs flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </div>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626] hover:text-[#FFFFFF] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset All
                  </button>
                )}
              </div>

              {/* Filter 1: Make */}
              <div>
                <label
                  htmlFor="sidebar-make"
                  className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-2"
                >
                  Make / Brand
                </label>
                <select
                  id="sidebar-make"
                  name="sidebarMake"
                  value={selectedBrand}
                  onChange={(e) => handleSelectBrand(e.target.value)}
                  className="w-full h-11 px-3 py-[11px] leading-5 rounded-xl bg-[#0B0D10] border border-[#9CA3AF]/30 text-sm font-medium text-[#FFFFFF] focus:outline-none focus:border-[#DC2626] cursor-pointer"
                >
                  <option value="All">All Sri Lankan Brands</option>
                  {MAKES.map((make) => (
                    <option key={make} value={make}>
                      {make}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter 2: Registration Status (Unregistered, Brand New, Registered - 1st Owner) */}
              <fieldset>
                <legend className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-2">
                  Registration Status
                </legend>
                <div className="grid grid-cols-1 gap-2">
                  {["All", ...REGISTRATION_STATUSES].map((status) => {
                    const active = selectedRegistration === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setSelectedRegistration(status)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border text-left transition-all cursor-pointer flex items-center justify-between ${
                          active
                            ? "bg-[#DC2626] text-[#FFFFFF] border-[#DC2626] shadow-sm"
                            : "bg-[#0B0D10] text-[#9CA3AF] border-[#9CA3AF]/20 hover:border-[#9CA3AF]/50 hover:text-[#FFFFFF]"
                        }`}
                      >
                        <span>
                          {status === "All"
                            ? "All (Unregistered & Registered)"
                            : status}
                        </span>
                        {active && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Filter 3: Body Type Pills */}
              <fieldset>
                <legend className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-2">
                  Body Style
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {["All", ...BODY_TYPES].map((type) => {
                    const active = selectedBodyType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSelectedBodyType(type)}
                        className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer truncate ${
                          active
                            ? "bg-[#DC2626] text-[#FFFFFF] border-[#DC2626] shadow-sm"
                            : "bg-[#0B0D10] text-[#9CA3AF] border-[#9CA3AF]/20 hover:border-[#9CA3AF]/50 hover:text-[#FFFFFF]"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Filter 4: Fuel Type Pills */}
              <fieldset>
                <legend className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-2">
                  Fuel / Powertrain
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {["All", ...FUEL_TYPES].map((fuel) => {
                    const active = selectedFuelType === fuel;
                    return (
                      <button
                        key={fuel}
                        type="button"
                        onClick={() => setSelectedFuelType(fuel)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? "bg-[#DC2626] text-[#FFFFFF] border-[#DC2626] shadow-sm"
                            : "bg-[#0B0D10] text-[#9CA3AF] border-[#9CA3AF]/20 hover:border-[#9CA3AF]/50 hover:text-[#FFFFFF]"
                        }`}
                      >
                        {fuel}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Filter 5: Transmission */}
              <fieldset>
                <legend className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-2">
                  Transmission
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {["All", ...TRANSMISSIONS].map((trans) => {
                    const active = selectedTransmission === trans;
                    return (
                      <button
                        key={trans}
                        type="button"
                        onClick={() => setSelectedTransmission(trans)}
                        className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? "bg-[#DC2626] text-[#FFFFFF] border-[#DC2626] shadow-sm"
                            : "bg-[#0B0D10] text-[#9CA3AF] border-[#9CA3AF]/20 hover:border-[#9CA3AF]/50 hover:text-[#FFFFFF]"
                        }`}
                      >
                        {trans}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Filter 6: Interactive Max Price Range Slider (LKR) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="price-range-slider"
                    className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]"
                  >
                    Max Price (LKR)
                  </label>
                  <span className="text-sm font-extrabold text-[#DC2626]">
                    {maxPrice >= 70000000
                      ? "Rs. 70M (All)"
                      : formatLkrMillions(maxPrice)}
                  </span>
                </div>
                <input
                  id="price-range-slider"
                  type="range"
                  min={6000000}
                  max={70000000}
                  step={500000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#DC2626] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-medium text-[#9CA3AF] mt-1">
                  <span>Rs. 6M</span>
                  <span>Rs. 18M</span>
                  <span>Rs. 70M</span>
                </div>
              </div>

              {/* Trade-in promo card inside sidebar */}
              <ScrollReveal delay={0.1}>
                <div
                  id="about"
                  className="p-4 rounded-xl bg-[#0B0D10] border border-[#9CA3AF]/20 text-[#FFFFFF] space-y-2.5"
                >
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DC2626]">
                    <BadgeDollarSign className="w-4 h-4" />
                    Exchange / Trade-In Your Vehicle
                  </div>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    Upgrade your registered Alto Works, Wagon R, Hilux, or Vezel with an
                    instant LKR trade-in valuation and same-day leasing approval.
                  </p>
                  <Link
                    href="/sell-trade"
                    className="block w-full text-center py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#DC2626]/90 text-[#FFFFFF] font-bold text-xs transition-colors"
                  >
                    Get LKR Trade-In Valuation →
                  </Link>
                </div>
              </ScrollReveal>
            </aside>

            {/* VEHICLE INVENTORY CARDS GRID WITH FRAMER MOTION LAYOUT & ANIMATEPRESENCE */}
            <div className="lg:col-span-9">
              <AnimatePresence mode="popLayout">
                {filteredAndSortedCars.length === 0 ? (
                  <motion.div
                    key="empty-state"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: AUTO_EASE }}
                    className="bg-[#18181B] rounded-2xl border border-[#9CA3AF]/20 p-12 text-center space-y-4"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#0B0D10] border border-[#9CA3AF]/20 text-[#DC2626] flex items-center justify-center mx-auto">
                      <CarFront className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-[#FFFFFF]">
                      No Showroom Vehicles Match Your Filter Combination
                    </h3>
                    <p className="text-sm text-[#9CA3AF] max-w-md mx-auto">
                      Try raising the LKR max price slider or clicking{" "}
                      <strong className="text-[#FFFFFF]">Show All Brands</strong>{" "}
                      to view all 14 Sri Lankan listings.
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#DC2626] text-[#FFFFFF] text-sm font-bold hover:bg-[#DC2626]/90 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Show All Brands
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="inventory-grid"
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6"
                  >
                    <AnimatePresence mode="popLayout">
                      {filteredAndSortedCars.map((car, index) => (
                        <CarCard key={car.id} car={car} index={index} />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function CarCard({ car, index }: { car: Car; index: number }) {
  // Sri Lankan 5-year (60-month) lease estimate with 30% down payment at 14% p.a.
  const leasePrincipal = car.price * 0.7;
  const monthlyRate = 0.14 / 12;
  const factor = Math.pow(1 + monthlyRate, 60);
  const estMonthlyLkr = Math.round(
    (leasePrincipal * (monthlyRate * factor)) / (factor - 1)
  );

  const whatsappText = encodeURIComponent(
    `Ayubowan Prime Road! I would like to inquire about the ${car.year} ${car.make} ${car.model} (${car.trim}) [${car.registrationStatus}] listed at ${formatLkrFull(car.price)} (Stock #${car.stockNumber}).`
  );
  const whatsappUrl = `https://wa.me/94763037470?text=${whatsappText}`;

  return (
    <motion.div
      layout
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ layout: { duration: 0.4, ease: AUTO_EASE } }}
      className="h-full"
    >
      <ScrollReveal
        delay={Math.min((index % 4) * 0.06, 0.24)}
        className="h-full"
      >
        <motion.article
          data-cursor="car"
          whileHover={{ y: -6 }}
          transition={{ duration: 0.3, ease: AUTO_EASE }}
          className="group h-full bg-[#18181B] rounded-2xl border border-[#9CA3AF]/20 overflow-hidden shadow-md hover:shadow-2xl hover:border-[#DC2626] transition-colors flex flex-col"
        >
      {/* Image Header with scale-[1.04] image zoom on hover */}
      <Link
        href={`/cars/${car.id}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0D10] block"
      >
        <img
          src={car.images[0]}
          alt={`${car.year} ${car.make} ${car.model} ${car.trim}`}
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent" />

        {/* Top badges: Registration Status + Special Badge */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-md border ${
              car.registrationStatus === "Unregistered" ||
              car.registrationStatus === "Brand New"
                ? "bg-[#DC2626] text-[#FFFFFF] border-[#DC2626]"
                : "bg-[#0B0D10]/90 text-[#FFFFFF] border-[#9CA3AF]/40"
            }`}
          >
            {car.registrationStatus}
          </span>
          {car.badge && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#0B0D10]/90 text-[#FFFFFF] border border-[#9CA3AF]/30 shadow-sm">
              {car.badge}
            </span>
          )}
        </div>

        {/* Bottom Engine Capacity (cc) & Fuel Type tag */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[#FFFFFF] text-xs font-semibold">
          <span className="inline-flex items-center gap-1">
            {car.fuelType === "Electric" && (
              <Zap className="w-3.5 h-3.5 text-[#DC2626]" />
            )}
            {car.fuelType} • {car.transmission}
          </span>
          <span className="bg-[#0B0D10]/90 border border-[#9CA3AF]/25 px-2.5 py-0.5 rounded text-[11px] font-bold text-[#FFFFFF]">
            {car.engineCapacity}
          </span>
        </div>
      </Link>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs font-semibold text-[#9CA3AF] mb-1">
            <span>
              YOM {car.year} • {car.stockNumber}
            </span>
            <span className="text-[#FFFFFF] inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" />{" "}
              {car.fuelEconomy}
            </span>
          </div>

          <Link
            href={`/cars/${car.id}`}
            className="block group-hover:text-[#DC2626] transition-colors"
          >
            <h3 className="text-lg font-extrabold text-[#FFFFFF] leading-snug">
              {car.year} {car.make} {car.model}
            </h3>
            <p className="text-xs font-medium text-[#9CA3AF] line-clamp-1">
              {car.trim}
            </p>
          </Link>

          {/* Sri Lankan Spec Pill Box: Mileage (km), Engine (cc), Transmission */}
          <div className="mt-4 grid grid-cols-3 gap-2 py-2.5 px-3 rounded-xl bg-[#0B0D10] border border-[#9CA3AF]/20 text-xs">
            <div className="flex flex-col">
              <span className="text-[10px] text-[#9CA3AF] uppercase font-semibold flex items-center gap-1">
                <Gauge className="w-3 h-3 text-[#DC2626]" /> Mileage
              </span>
              <span className="font-bold text-[#FFFFFF] mt-0.5">
                <AnimatedCounter value={car.mileage} suffix=" km" />
              </span>
            </div>

            <div className="flex flex-col border-x border-[#18181B] px-2">
              <span className="text-[10px] text-[#9CA3AF] uppercase font-semibold flex items-center gap-1">
                <Cpu className="w-3 h-3 text-[#DC2626]" /> Engine
              </span>
              <span className="font-bold text-[#FFFFFF] mt-0.5 truncate">
                {car.engineCapacityCC > 0 ? (
                  <AnimatedCounter value={car.engineCapacityCC} suffix="cc" />
                ) : (
                  "40 kWh"
                )}
              </span>
            </div>

            <div className="flex flex-col pl-1">
              <span className="text-[10px] text-[#9CA3AF] uppercase font-semibold flex items-center gap-1">
                <Settings2 className="w-3 h-3 text-[#DC2626]" /> Gear
              </span>
              <span className="font-bold text-[#FFFFFF] mt-0.5 truncate">
                {car.transmission}
              </span>
            </div>
          </div>
        </div>

        {/* LKR Price, Monthly Lease Estimate & Direct WhatsApp Inquiry + Details Buttons */}
        <div className="pt-3 border-t border-[#9CA3AF]/15 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="block text-lg font-extrabold text-[#FFFFFF]">
                <AnimatedCounter value={car.price} prefix="Rs. " />
              </span>
              <span className="text-[11px] font-medium text-[#9CA3AF]">
                ({formatLkrMillions(car.price)}) • Lease Est.{" "}
                <AnimatedCounter
                  value={estMonthlyLkr}
                  prefix="Rs. "
                  suffix="/mo*"
                />
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp inquiry for ${car.year} ${car.make} ${car.model}`}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#0B0D10] hover:bg-[#18181B] text-[#FFFFFF] border border-[#9CA3AF]/30 hover:border-[#DC2626] text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#DC2626]" />
              WhatsApp
            </a>

            <Link
              href={`/cars/${car.id}`}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#DC2626]/90 text-[#FFFFFF] text-xs font-bold transition-colors shadow-sm shadow-[#DC2626]/20"
            >
              View Details
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
        </motion.article>
      </ScrollReveal>
    </motion.div>
  );
}
