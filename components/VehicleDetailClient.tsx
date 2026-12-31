"use client";

import React, { useState, useRef, useEffect, useId, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  cars,
  formatLkrFull,
  formatLkrMillions,
  formatNumber,
} from "@/data/cars";
import { SectionAutomotiveCornerAccents } from "@/components/AutomotiveBackgroundAccents";
import AnimatedCounter from "@/components/AnimatedCounter";
import Car3DViewer from "@/components/Car3DViewer";
import {
  ArrowLeft,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  Calculator,
  Sparkles,
  PhoneCall,
  X,
  ChevronLeft,
  ChevronRight,
  BadgeDollarSign,
  MessageCircle,
  Box,
  Images,
} from "lucide-react";

const MODEL_3D_BY_CAR_ID: Record<string, string> = {
  "toyota-raize-z-turbo-2023": "/models/toyota-raize.glb",
  "toyota-aqua-gr-sport-2023": "/models/toyota-aqua.glb",
  "toyota-hilux-revo-rocco-2022": "/models/toyota-hilux.glb",
  "toyota-land-cruiser-250-2025": "/models/toyota-land-cruiser.glb",
  "suzuki-wagon-r-fz-hybrid-2023": "/models/suzuki-wagon-r.glb",
  "suzuki-swift-1-2-glx-2022": "/models/suzuki-swift-glx.glb",
  "suzuki-alto-works-2017": "/models/suzuki-alto-works.glb",
  "honda-vezel-z-play-ehev-2024": "/models/honda-vezel.glb",
  "honda-civic-type-r-fl5": "/models/honda-civic-type-r.glb",
  "nissan-navara-calibre-e-2021": "/models/nissan-navara.glb",
  "nissan-kicks-epower-x-2021": "/models/nissan-kicks.glb",
  "daihatsu-copen-gr-sport-2020": "/models/daihatsu-copen.glb",
  "mitsubishi-montero-sport-gls-2020": "/models/mitsubishi-montero-sport.glb",
  "kia-sonet-gt-line-turbo-2024": "/models/kia-sonet.glb",
};

export default function VehicleDetailClient({ car }: { car: Car }) {
  // Photo Gallery & 3D View state
  const model3dSrc = MODEL_3D_BY_CAR_ID[car.id] ?? null;
  const [viewMode, setViewMode] = useState<"2d" | "3d">("2d");
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Sri Lankan Leasing / Finance Estimator state (LKR)
  const [financeMode, setFinanceMode] = useState<"lease" | "loan">("lease");
  const [downPayment, setDownPayment] = useState<number>(
    Math.round((car.price * 0.3) / 100000) * 100000
  );
  const [tradeInCredit, setTradeInCredit] = useState<number>(0);
  const [termYears, setTermYears] = useState<number>(5);
  const [annualRate, setAnnualRate] = useState<number>(13.5);
  const [leasingPartner, setLeasingPartner] = useState<string>(
    "People's Leasing & Finance (PLC)"
  );

  // Native <dialog> Test Drive Modal ref & state
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();
  const [isTestDriveOpen, setIsTestDriveOpen] = useState(false);
  const [testDriveSubmitted, setTestDriveSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    fullName: "",
    email: "",
    phone: "",
    preferredDate: "2026-12-03",
    preferredTime: "10:30 AM",
    locationType: "Colombo 07 Showroom Inspection & Test Drive",
    notes: "",
  });

  // Fallback for browsers without native closedby="any" light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (isDialogContent) return;
        dialog.close();
      };
      dialog.addEventListener("click", handleBackdropClick);
      return () => dialog.removeEventListener("click", handleBackdropClick);
    }
  }, []);

  const openTestDriveModal = () => {
    setTestDriveSubmitted(false);
    setIsSubmitting(false);
    setIsTestDriveOpen(true);
    dialogRef.current?.showModal();
  };

  const closeTestDriveModal = () => {
    setIsTestDriveOpen(false);
    dialogRef.current?.close();
  };

  const handleTestDriveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setTestDriveSubmitted(true);
    }, 350);
  };

  // Sri Lankan Monthly Lease / Speed Draft Calculation in LKR
  const paymentSummary = useMemo(() => {
    const termMonths = termYears * 12;
    const netFinanced = Math.max(0, car.price - downPayment - tradeInCredit);
    const monthlyRate = annualRate / 100 / 12;

    if (monthlyRate === 0 || netFinanced === 0) {
      return {
        monthly: Math.round(netFinanced / termMonths),
        totalFinanced: netFinanced,
        stampDutyAndDoc: 45000,
        termMonths,
      };
    }

    const factor = Math.pow(1 + monthlyRate, termMonths);
    const monthlyInstallment =
      (netFinanced * (monthlyRate * factor)) / (factor - 1);

    // If Speed Draft / Interest-Only Structure is selected vs Standard Amortized Lease
    const adjustedMonthly =
      financeMode === "lease"
        ? Math.round(monthlyInstallment)
        : Math.round(monthlyInstallment * 0.96);

    return {
      monthly: adjustedMonthly,
      totalFinanced: netFinanced,
      stampDutyAndDoc: Math.round(netFinanced * 0.01),
      termMonths,
    };
  }, [car.price, downPayment, tradeInCredit, termYears, annualRate, financeMode]);

  const similarCars = useMemo(() => {
    return cars
      .filter(
        (c) =>
          c.id !== car.id &&
          (c.bodyType === car.bodyType || c.make === car.make)
      )
      .slice(0, 3);
  }, [car]);

  const whatsappText = encodeURIComponent(
    `Ayubowan Prime Road! I am interested in the ${car.year} ${car.make} ${car.model} (${car.trim}) [${car.registrationStatus}] listed at ${formatLkrFull(car.price)} (Stock #${car.stockNumber}). Please share inspection and leasing details.`
  );
  const whatsappUrl = `https://wa.me/94763037470?text=${whatsappText}`;

  return (
    <div className="relative min-h-screen bg-telemetry-grid text-zinc-100 pb-20 overflow-hidden">
      <SectionAutomotiveCornerAccents />
      {/* Top Breadcrumb Bar */}
      <div className="relative z-10 bg-[#18181B]/95 backdrop-blur-md border-b border-[#9CA3AF]/20">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm">
            <Link
              href="/#inventory"
              className="inline-flex items-center gap-1.5 font-bold text-zinc-200 hover:text-[#DC2626] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#DC2626]" />
              Back to Colombo Showroom
            </Link>
            <span className="text-zinc-600">/</span>
            <span className="text-[#9CA3AF] font-medium">{car.make}</span>
            <span className="text-zinc-600">/</span>
            <span className="text-white font-bold">
              {car.year} {car.model}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="px-2.5 py-1 rounded-md bg-[#0B0D10] border border-zinc-800 text-[#FFFFFF]">
              {car.registrationStatus}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#0B0D10] border border-zinc-800 text-[#9CA3AF]">
              Chassis: {car.chassisCode}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#DC2626]/15 border border-[#DC2626]/40 text-[#DC2626]">
              Stock #{car.stockNumber}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 7 COLUMNS: Interactive Photo Gallery + Full Sri Lankan Vehicle Specifications */}
          <div className="lg:col-span-7 space-y-8">
            {/* PHOTO GALLERY / 3D VIEWER */}
            <div className="bg-[#18181B] rounded-2xl border border-[#9CA3AF]/20 overflow-hidden shadow-lg">
              {model3dSrc && (
                <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#0B0D10] border-b border-[#9CA3AF]/20">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Showroom Inspection Mode
                  </span>
                  <div
                    role="tablist"
                    aria-label="Vehicle media view mode"
                    className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#18181B] border border-[#9CA3AF]/20"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "2d"}
                      onClick={() => setViewMode("2d")}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        viewMode === "2d"
                          ? "bg-[#DC2626] text-white shadow-sm shadow-[#DC2626]/30"
                          : "text-[#9CA3AF] hover:text-white"
                      }`}
                    >
                      <Images className="w-3.5 h-3.5" />
                      <span>2D Photos</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "3d"}
                      onClick={() => setViewMode("3d")}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        viewMode === "3d"
                          ? "bg-[#DC2626] text-white shadow-sm shadow-[#DC2626]/30"
                          : "text-[#9CA3AF] hover:text-white"
                      }`}
                    >
                      <Box className="w-3.5 h-3.5" />
                      <span>3D View</span>
                    </button>
                  </div>
                </div>
              )}

              {viewMode === "3d" && model3dSrc ? (
                <Car3DViewer
                  src={model3dSrc}
                  alt={`${car.year} ${car.make} ${car.model} 3D model`}
                  poster={car.images[0]}
                  className="rounded-none border-0"
                />
              ) : (
                <>
                  <div className="relative aspect-[16/10] bg-[#0B0D10] overflow-hidden">
                <img
                  src={car.images[activeImageIdx]}
                  alt={`${car.year} ${car.make} ${car.model} view ${
                    activeImageIdx + 1
                  }`}
                  className="w-full h-full object-cover transition-all duration-300"
                />

                {/* Top Badge Overlay */}
                <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#DC2626] text-white shadow-sm">
                    {car.registrationStatus}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0B0D10]/90 border border-zinc-700 text-white backdrop-blur-md">
                    {car.engineCapacity} • {car.fuelType}
                  </span>
                  {car.badge && (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0B0D10]/90 border border-[#DC2626]/60 text-white">
                      {car.badge}
                    </span>
                  )}
                </div>

                {/* Prev / Next Image Controls */}
                <button
                  type="button"
                  aria-label="Previous vehicle photo"
                  onClick={() =>
                    setActiveImageIdx((prev) =>
                      prev === 0 ? car.images.length - 1 : prev - 1
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B0D10]/80 hover:bg-[#DC2626] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next vehicle photo"
                  onClick={() =>
                    setActiveImageIdx((prev) =>
                      prev === car.images.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B0D10]/80 hover:bg-[#DC2626] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-3 right-4 px-2.5 py-1 rounded-md bg-[#0B0D10]/85 border border-zinc-800 text-white text-xs font-semibold">
                  Photo {activeImageIdx + 1} of {car.images.length}
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div
                className={`p-3 bg-[#0B0D10] border-t border-zinc-800 grid gap-3 ${
                  car.images.length >= 5 ? "grid-cols-5" : "grid-cols-4"
                }`}
              >
                {car.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`relative aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImageIdx === idx
                        ? "border-[#DC2626] ring-2 ring-[#DC2626]/30 scale-[1.02]"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
                </>
              )}
            </div>

            {/* OVERVIEW & DESCRIPTION */}
            <div className="bg-[#18181B] rounded-2xl border border-zinc-800 p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-white">
                  Vehicle Overview &amp; Inspection Notes
                </h2>
                <p className="mt-2.5 text-[#9CA3AF] leading-relaxed text-sm sm:text-base">
                  {car.description}
                </p>
              </div>

              {/* Highlighted Sri Lankan Spec Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-4 rounded-xl bg-[#0B0D10] border border-zinc-800">
                  <span className="text-xs font-semibold text-[#9CA3AF] uppercase">
                    Engine Capacity
                  </span>
                  <p className="text-base font-extrabold text-white mt-0.5">
                    {car.engineCapacity}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#0B0D10] border border-zinc-800">
                  <span className="text-xs font-semibold text-[#9CA3AF] uppercase">
                    Fuel Economy
                  </span>
                  <p className="text-base font-extrabold text-[#DC2626] mt-0.5">
                    {car.fuelEconomy}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#0B0D10] border border-zinc-800">
                  <span className="text-xs font-semibold text-[#9CA3AF] uppercase">
                    Power Output
                  </span>
                  <p className="text-base font-extrabold text-white mt-0.5">
                    <AnimatedCounter value={car.horsepower} suffix=" HP" />
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#0B0D10] border border-zinc-800">
                  <span className="text-xs font-semibold text-[#9CA3AF] uppercase">
                    Grade / History
                  </span>
                  <p className="text-xs font-extrabold text-white mt-1">
                    {car.auctionGradeOrSeries}
                  </p>
                </div>
              </div>
            </div>

            {/* FULL SRI LANKAN TECHNICAL SPECIFICATIONS TABLE */}
            <div className="bg-[#18181B] rounded-2xl border border-zinc-800 p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-extrabold text-white mb-5">
                Sri Lankan Registration &amp; Technical Specs
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                <div className="flex justify-between py-2.5 border-b border-zinc-800">
                  <dt className="text-[#9CA3AF] font-medium">Make &amp; Model</dt>
                  <dd className="font-bold text-white">
                    {car.make} {car.model}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5 border-b border-zinc-800">
                  <dt className="text-[#9CA3AF] font-medium">Grade / Package</dt>
                  <dd className="font-bold text-white">{car.trim}</dd>
                </div>
                <div className="flex justify-between py-2.5 border-b border-zinc-800">
                  <dt className="text-[#9CA3AF] font-medium">
                    Year of Manufacture (YOM)
                  </dt>
                  <dd className="font-bold text-white">{car.year}</dd>
                </div>
                <div className="flex justify-between py-2.5 border-b border-zinc-800">
                  <dt className="text-[#9CA3AF] font-medium">
                    Registration Status
                  </dt>
                  <dd className="font-bold text-[#DC2626]">
                    {car.registrationStatus}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5 border-b border-zinc-800">
                  <dt className="text-[#9CA3AF] font-medium">
                    Genuine Mileage
                  </dt>
                  <dd className="font-bold text-white">
                    {formatNumber(car.mileage)} km
                  </dd>
                </div>
                <div className="flex justify-between py-2.5 border-b border-zinc-800">
                  <dt className="text-[#9CA3AF] font-medium">
                    Engine Capacity
                  </dt>
                  <dd className="font-bold text-white">{car.engineCapacity}</dd>
                </div>
                <div className="flex justify-between py-2.5 border-b border-zinc-800">
                  <dt className="text-[#9CA3AF] font-medium">
                    Fuel / Powertrain
                  </dt>
                  <dd className="font-bold text-white">{car.fuelType}</dd>
                </div>
                <div className="flex justify-between py-2.5 border-b border-zinc-800">
                  <dt className="text-[#9CA3AF] font-medium">Transmission</dt>
                  <dd className="font-bold text-white">{car.transmission}</dd>
                </div>
                <div className="flex justify-between py-2.5 border-b border-zinc-800">
                  <dt className="text-[#9CA3AF] font-medium">
                    Exterior Colour
                  </dt>
                  <dd className="font-bold text-white">{car.exteriorColor}</dd>
                </div>
                <div className="flex justify-between py-2.5 border-b border-zinc-800">
                  <dt className="text-[#9CA3AF] font-medium">Interior Trim</dt>
                  <dd className="font-bold text-white">{car.interiorColor}</dd>
                </div>
              </dl>
            </div>

            {/* FACTORY EQUIPPED FEATURES */}
            <div className="bg-[#18181B] rounded-2xl border border-zinc-800 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-extrabold text-white">
                  Factory Options &amp; Safety Equipment
                </h2>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0B0D10] border border-zinc-800 text-[#DC2626]">
                  {car.features.length} Equipped Options
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {car.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#0B0D10] border border-zinc-800 text-sm font-semibold text-zinc-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLUMNS: LKR Pricing, Direct WhatsApp Showroom Inquiry, Test Drive Trigger & Sri Lankan Leasing Estimator */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            {/* PRIMARY PRICING & CTA CARD */}
            <div className="bg-[#18181B] rounded-2xl border border-zinc-800 p-6 shadow-lg space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                    <ShieldCheck className="w-4 h-4" />{" "}
                    {car.registrationStatus} • {car.auctionGradeOrSeries}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    {car.year} {car.make} {car.model}
                  </h1>
                  <p className="text-sm font-medium text-[#9CA3AF]">
                    {car.trim}
                  </p>
                </div>
              </div>

              {/* LKR Price Display */}
              <div className="p-4 rounded-2xl bg-[#0B0D10] border border-zinc-800 text-white flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#9CA3AF] font-semibold">
                    Colombo Showroom Price (LKR)
                  </span>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                    <AnimatedCounter value={car.price} prefix="Rs. " />
                  </p>
                  <span className="text-xs font-semibold text-[#9CA3AF]">
                    ({formatLkrMillions(car.price)})
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#9CA3AF] font-semibold block">
                    Est. {termYears}-Yr Lease
                  </span>
                  <span className="text-lg sm:text-xl font-extrabold text-[#DC2626]">
                    Rs. {formatNumber(paymentSummary.monthly)}/mo
                  </span>
                </div>
              </div>

              {/* Quick Meta Badges */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2.5 rounded-xl bg-[#0B0D10] border border-zinc-800">
                  <span className="text-[#9CA3AF] block font-medium">
                    Mileage
                  </span>
                  <span className="font-extrabold text-white">
                    <AnimatedCounter value={car.mileage} suffix=" km" />
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#0B0D10] border border-zinc-800">
                  <span className="text-[#9CA3AF] block font-medium">
                    Engine
                  </span>
                  <span className="font-extrabold text-white">
                    {car.engineCapacity}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#0B0D10] border border-zinc-800">
                  <span className="text-[#9CA3AF] block font-medium">
                    Transmission
                  </span>
                  <span className="font-extrabold text-white">
                    {car.transmission}
                  </span>
                </div>
              </div>

              {/* Action Buttons: Book Test Drive + Direct WhatsApp Showroom Inquiry */}
              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={openTestDriveModal}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white font-bold text-sm shadow-lg shadow-[#DC2626]/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  Book a Test Drive / Inspection
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#0B0D10] hover:bg-zinc-900 text-white border border-[#DC2626]/60 hover:border-[#DC2626] font-bold text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#DC2626]" />
                  WhatsApp Showroom Inquiry (+94 76 303 7470)
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href={`/sell-trade?targetCar=${encodeURIComponent(
                      `${car.year} ${car.make} ${car.model}`
                    )}`}
                    className="py-3 px-4 rounded-xl bg-[#0B0D10] border border-zinc-700 hover:border-zinc-500 text-zinc-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <BadgeDollarSign className="w-4 h-4 text-[#DC2626]" />
                    Exchange / Trade-In
                  </Link>
                  <a
                    href="tel:+94763037470"
                    className="py-3 px-4 rounded-xl bg-[#0B0D10] border border-zinc-700 hover:border-zinc-500 text-zinc-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <PhoneCall className="w-4 h-4 text-[#DC2626]" />
                    +94 76 303 7470
                  </a>
                </div>
              </div>
            </div>

            {/* SRI LANKAN LEASING & FINANCE ESTIMATOR (LKR) */}
            <div className="bg-[#18181B] rounded-2xl border border-zinc-800 p-6 shadow-lg space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#0B0D10] border border-zinc-800 text-[#DC2626] flex items-center justify-center">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-extrabold text-white">
                      Sri Lankan Leasing Estimator
                    </h2>
                    <p className="text-xs text-[#9CA3AF]">
                      Up to 70% Lease Facility • 1-Hour Approval
                    </p>
                  </div>
                </div>

                {/* Standard Lease vs Speed Draft Toggle */}
                <div
                  role="group"
                  aria-label="Sri Lankan financing facility type"
                  className="inline-flex rounded-xl bg-[#0B0D10] border border-zinc-800 p-1"
                >
                  <button
                    type="button"
                    onClick={() => setFinanceMode("lease")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      financeMode === "lease"
                        ? "bg-[#DC2626] text-white shadow-sm"
                        : "text-[#9CA3AF] hover:text-white"
                    }`}
                  >
                    Lease
                  </button>
                  <button
                    type="button"
                    onClick={() => setFinanceMode("loan")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      financeMode === "loan"
                        ? "bg-[#DC2626] text-white shadow-sm"
                        : "text-[#9CA3AF] hover:text-white"
                    }`}
                  >
                    Auto Loan
                  </button>
                </div>
              </div>

              {/* Calculated Monthly Lease Highlight Box */}
              <div className="p-4 rounded-xl bg-[#0B0D10] border border-zinc-800 flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                    Est. Monthly{" "}
                    {financeMode === "lease" ? "Lease Rental" : "Installment"}
                  </span>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                    Rs. {formatNumber(paymentSummary.monthly)}
                    <span className="text-xs font-semibold text-[#9CA3AF]">
                      /mo
                    </span>
                  </div>
                </div>
                <div className="text-right text-xs text-[#9CA3AF] space-y-0.5">
                  <div>
                    Lease Amount:{" "}
                    <strong className="text-white">
                      {formatLkrMillions(paymentSummary.totalFinanced)}
                    </strong>
                  </div>
                  <div>
                    Period:{" "}
                    <strong className="text-white">
                      {termYears} Years ({paymentSummary.termMonths} Mo)
                    </strong>
                  </div>
                </div>
              </div>

              {/* Calculator Controls */}
              <div className="space-y-4">
                {/* Down Payment Slider (LKR) */}
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <label
                      htmlFor="calc-down-payment"
                      className="text-[#9CA3AF]"
                    >
                      Down Payment (
                      {Math.round((downPayment / car.price) * 100)}%)
                    </label>
                    <span className="text-white">
                      {formatLkrFull(downPayment)}
                    </span>
                  </div>
                  <input
                    id="calc-down-payment"
                    type="range"
                    min={Math.round((car.price * 0.2) / 100000) * 100000}
                    max={Math.round((car.price * 0.7) / 100000) * 100000}
                    step={250000}
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full accent-[#DC2626] cursor-pointer"
                  />
                </div>

                {/* Estimated Trade-In Credit Slider (LKR) */}
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <label htmlFor="calc-trade-in" className="text-[#9CA3AF]">
                      Vehicle Exchange / Trade-In Credit
                    </label>
                    <span className="text-[#DC2626]">
                      {formatLkrFull(tradeInCredit)}
                    </span>
                  </div>
                  <input
                    id="calc-trade-in"
                    type="range"
                    min={0}
                    max={Math.min(15000000, Math.round(car.price * 0.5))}
                    step={250000}
                    value={tradeInCredit}
                    onChange={(e) => setTradeInCredit(Number(e.target.value))}
                    className="w-full accent-[#DC2626] cursor-pointer"
                  />
                </div>

                {/* Lease Period Selector (1 to 7 Years) */}
                <fieldset>
                  <legend className="block text-xs font-bold text-[#9CA3AF] mb-1.5">
                    Lease Period (Years)
                  </legend>
                  <div className="grid grid-cols-5 gap-2">
                    {[3, 4, 5, 6, 7].map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setTermYears(yr)}
                        className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          termYears === yr
                            ? "bg-[#DC2626] text-white border-[#DC2626]"
                            : "bg-[#0B0D10] text-[#9CA3AF] border-zinc-800 hover:text-white"
                        }`}
                      >
                        {yr} Yr
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Sri Lankan Leasing Partner & Interest Rate */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="calc-partner"
                      className="block text-xs font-bold text-[#9CA3AF] mb-1.5"
                    >
                      Leasing / Bank Partner
                    </label>
                    <select
                      id="calc-partner"
                      value={leasingPartner}
                      onChange={(e) => setLeasingPartner(e.target.value)}
                      className="w-full h-10 px-3 py-[11px] leading-4 rounded-xl bg-[#0B0D10] border border-zinc-700 text-xs font-bold text-white focus:outline-none focus:border-[#DC2626] cursor-pointer"
                    >
                      <option value="People's Leasing & Finance (PLC)">
                        People&apos;s Leasing (PLC)
                      </option>
                      <option value="LB Finance PLC">LB Finance PLC</option>
                      <option value="LOLC Finance PLC">LOLC Finance PLC</option>
                      <option value="CDB Finance">
                        Citizens Development (CDB)
                      </option>
                      <option value="Commercial Bank Leasing">
                        Commercial Bank Leasing
                      </option>
                      <option value="Sampath Bank Leasing">
                        Sampath Bank Leasing
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="calc-apr"
                      className="block text-xs font-bold text-[#9CA3AF] mb-1.5"
                    >
                      Annual Rate (% p.a.)
                    </label>
                    <select
                      id="calc-apr"
                      value={annualRate}
                      onChange={(e) => setAnnualRate(Number(e.target.value))}
                      className="w-full h-10 px-3 py-[11px] leading-4 rounded-xl bg-[#0B0D10] border border-zinc-700 text-xs font-bold text-white focus:outline-none focus:border-[#DC2626] cursor-pointer"
                    >
                      <option value={12.9}>12.9% p.a. (Prime Green EV/Hybrid)</option>
                      <option value={13.5}>13.5% p.a. (Standard Registered)</option>
                      <option value={14.5}>14.5% p.a. (Flexible Speed Draft)</option>
                      <option value={15.5}>15.5% p.a. (Commercial / 7-Year)</option>
                    </select>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-[#9CA3AF] leading-normal">
                *Leasing facilities subject to CBSL LTV guidelines and credit
                approval by {leasingPartner}. On-site leasing officers available
                at our Colombo 07 showroom.
              </p>
            </div>
          </div>
        </div>

        {/* SIMILAR VEHICLES SECTION */}
        {similarCars.length > 0 && (
          <div className="mt-16 pt-12 border-t border-zinc-800">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-white">
                  Similar Showroom Vehicles in Colombo
                </h2>
                <p className="text-sm text-[#9CA3AF]">
                  Compare other {car.bodyType} and {car.make} models in our
                  Sri Lankan inventory
                </p>
              </div>
              <Link
                href="/#inventory"
                className="text-sm font-bold text-[#DC2626] hover:text-red-400"
              >
                View All {cars.length} Vehicles →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarCars.map((item) => (
                <Link
                  key={item.id}
                  href={`/cars/${item.id}`}
                  className="group bg-[#18181B] rounded-2xl border border-zinc-800 hover:border-[#DC2626]/60 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] bg-[#0B0D10] overflow-hidden relative">
                    <img
                      src={item.images[0]}
                      alt={`${item.year} ${item.make} ${item.model}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#DC2626] text-white">
                      {item.registrationStatus}
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-extrabold text-white group-hover:text-[#DC2626] transition-colors">
                        {item.year} {item.make} {item.model}
                      </h3>
                      <p className="text-xs text-[#9CA3AF]">
                        {formatNumber(item.mileage)} km •{" "}
                        {item.engineCapacity}
                      </p>
                    </div>
                    <span className="text-base font-extrabold text-white whitespace-nowrap">
                      {formatLkrMillions(item.price)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* NATIVE <DIALOG> MODAL: BOOK A TEST DRIVE IN COLOMBO */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        onClose={() => setIsTestDriveOpen(false)}
        suppressHydrationWarning
        {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
        className="w-full max-w-lg rounded-2xl bg-[#18181B] text-white p-0 shadow-2xl border border-zinc-700 m-auto"
      >
        <AnimatePresence>
          {isTestDriveOpen && (
            <motion.div
              key="test-drive-modal-content"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              className="p-6 sm:p-7"
            >
          {/* Modal Header */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-800">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                <Sparkles className="w-3.5 h-3.5" /> Prime Road Colombo 07
              </span>
              <h1
                id={dialogTitleId}
                className="text-xl font-extrabold text-white mt-0.5"
              >
                Book Inspection &amp; Test Drive
              </h1>
              <p className="text-xs text-[#9CA3AF] mt-0.5">
                {car.year} {car.make} {car.model} ({car.engineCapacity}) •{" "}
                {formatLkrFull(car.price)}
              </p>
            </div>
            <button
              type="button"
              onClick={closeTestDriveModal}
              aria-label="Close test drive booking modal"
              className="p-2 rounded-xl text-[#9CA3AF] hover:text-white hover:bg-[#0B0D10] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {testDriveSubmitted ? (
            <div
              role="status"
              aria-live="polite"
              className="py-8 text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#DC2626]/20 text-[#DC2626] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-xl font-extrabold text-white">
                  Showroom Appointment Confirmed!
                </h2>
                <p className="text-sm text-[#9CA3AF] max-w-sm mx-auto">
                  Ayubowan,{" "}
                  <strong className="text-white">
                    {bookingDetails.fullName}
                  </strong>
                  . We have reserved the{" "}
                  <strong className="text-white">
                    {car.year} {car.make} {car.model}
                  </strong>{" "}
                  for{" "}
                  <strong className="text-white">
                    {bookingDetails.preferredDate} at{" "}
                    {bookingDetails.preferredTime}
                  </strong>
                  .
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#0B0D10] border border-zinc-800 text-xs text-[#9CA3AF] text-left space-y-1">
                <div>
                  <strong className="text-white">Location:</strong>{" "}
                  {bookingDetails.locationType}
                </div>
                <div>
                  <strong className="text-white">Confirmation sent to:</strong>{" "}
                  {bookingDetails.email} &amp; {bookingDetails.phone}
                </div>
                <div>
                  <strong className="text-white">Stock #:</strong>{" "}
                  {car.stockNumber} ({car.registrationStatus})
                </div>
              </div>
              <button
                type="button"
                onClick={closeTestDriveModal}
                className="w-full py-3.5 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Done &amp; Return to Vehicle
              </button>
            </div>
          ) : (
            <form
              method="post"
              onSubmit={handleTestDriveSubmit}
              className="mt-5 space-y-4"
            >
              <div>
                <label
                  htmlFor="td-full-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1"
                >
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="td-full-name"
                  name="fullName"
                  type="text"
                  required
                  autoFocus
                  autoComplete="name"
                  placeholder="Kasun Perera"
                  value={bookingDetails.fullName}
                  onChange={(e) =>
                    setBookingDetails({
                      ...bookingDetails,
                      fullName: e.target.value,
                    })
                  }
                  className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="td-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1"
                  >
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="td-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="kasun@example.lk"
                    value={bookingDetails.email}
                    onChange={(e) =>
                      setBookingDetails({
                        ...bookingDetails,
                        email: e.target.value,
                      })
                    }
                    className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="td-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1"
                  >
                    Mobile / WhatsApp Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="td-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="077 755 0199"
                    value={bookingDetails.phone}
                    onChange={(e) =>
                      setBookingDetails({
                        ...bookingDetails,
                        phone: e.target.value,
                      })
                    }
                    className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="td-date"
                    className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1"
                  >
                    Preferred Date <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="td-date"
                    name="preferredDate"
                    type="date"
                    required
                    value={bookingDetails.preferredDate}
                    onChange={(e) =>
                      setBookingDetails({
                        ...bookingDetails,
                        preferredDate: e.target.value,
                      })
                    }
                    className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="td-time"
                    className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1"
                  >
                    Preferred Time Slot <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="td-time"
                    name="preferredTime"
                    value={bookingDetails.preferredTime}
                    onChange={(e) =>
                      setBookingDetails({
                        ...bookingDetails,
                        preferredTime: e.target.value,
                      })
                    }
                    className="w-full h-11 px-3.5 py-[11px] leading-5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626] cursor-pointer"
                  >
                    <option value="09:30 AM">09:30 AM</option>
                    <option value="10:30 AM">10:30 AM</option>
                    <option value="01:30 PM">01:30 PM</option>
                    <option value="03:30 PM">03:30 PM</option>
                    <option value="05:30 PM">05:30 PM</option>
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                  Inspection Preference
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    "Colombo 07 Showroom Inspection & Test Drive",
                    "Home / Office Inspection (Western Province)",
                  ].map((option) => (
                    <label
                      key={option}
                      className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                        bookingDetails.locationType === option
                          ? "bg-[#DC2626]/15 border-[#DC2626] text-white"
                          : "bg-[#0B0D10] border-zinc-800 text-[#9CA3AF]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="locationType"
                        value={option}
                        checked={bookingDetails.locationType === option}
                        onChange={(e) =>
                          setBookingDetails({
                            ...bookingDetails,
                            locationType: e.target.value,
                          })
                        }
                        className="accent-[#DC2626]"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="td-notes"
                  className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1"
                >
                  Optional Notes or Exchange Vehicle Info
                </label>
                <textarea
                  id="td-notes"
                  name="notes"
                  rows={2}
                  placeholder="E.g., Looking to trade in my 2018 Suzuki Wagon R Stingray (CBH-xxxx)..."
                  value={bookingDetails.notes}
                  onChange={(e) =>
                    setBookingDetails({
                      ...bookingDetails,
                      notes: e.target.value,
                    })
                  }
                  className="w-full p-3 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeTestDriveModal}
                  className="px-4 py-3 rounded-xl border border-zinc-700 text-xs font-bold text-[#9CA3AF] hover:text-white hover:bg-[#0B0D10] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-xl bg-[#DC2626] hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold shadow-md shadow-[#DC2626]/25 cursor-pointer"
                >
                  {isSubmitting
                    ? "Reserving Appointment..."
                    : "Confirm Test Drive Reservation"}
                </button>
              </div>
            </form>
          )}
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </div>
  );
}
