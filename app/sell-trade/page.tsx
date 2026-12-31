"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeroAutomotiveBackdrop,
  SectionAutomotiveCornerAccents,
} from "@/components/AutomotiveBackgroundAccents";
import { formatLkrFull, formatLkrMillions, formatNumber } from "@/data/cars";
import {
  BadgeDollarSign,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Clock,
  ArrowRight,
  RotateCcw,
  Award,
  FileCheck2,
  Banknote,
} from "lucide-react";

type VehicleCondition = "Excellent" | "Very Good" | "Good" | "Fair";

export default function SellTradePage() {
  const [formData, setFormData] = useState({
    year: "2019",
    make: "Suzuki",
    model: "Wagon R Stingray",
    trim: "Safety Package (CBH-xxxx)",
    mileage: "42000",
    vinOrPlate: "CBH-4821",
    condition: "Very Good" as VehicleCondition,
    accidentHistory: "None (Original Paint & Clean CR)",
    powertrain: "Hybrid",
    intent: "Exchange Toward a PRIME ROAD Vehicle",
    fullName: "",
    email: "",
    phone: "",
    cityOrDistrict: "Colombo",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  // Dynamic Sri Lankan Market Valuation in LKR
  const valuationEstimate = useMemo(() => {
    const yearNum = Number(formData.year) || 2019;
    const mileageKm = Number(formData.mileage) || 45000;
    const makeLower = formData.make.toLowerCase();
    const modelLower = formData.model.toLowerCase();

    // Base Sri Lankan market anchor in LKR
    let baseRecentLkr = 11500000;
    if (
      modelLower.includes("montero") ||
      modelLower.includes("land cruiser")
    ) {
      baseRecentLkr = 38000000;
    } else if (
      modelLower.includes("vezel") ||
      modelLower.includes("raize") ||
      modelLower.includes("sonet") ||
      modelLower.includes("premio") ||
      modelLower.includes("hilux")
    ) {
      baseRecentLkr = 15500000;
    } else if (
      makeLower.includes("suzuki") ||
      makeLower.includes("daihatsu") ||
      modelLower.includes("wagon r") ||
      modelLower.includes("copen") ||
      modelLower.includes("alto")
    ) {
      baseRecentLkr = 8600000;
    }

    const ageYears = Math.max(0, 2024 - yearNum);
    const ageFactor = Math.max(0.55, 1 - ageYears * 0.045);
    const mileagePenalty = Math.min(2200000, Math.round(mileageKm * 18));

    const conditionMultiplier =
      formData.condition === "Excellent"
        ? 1.06
        : formData.condition === "Very Good"
        ? 1.0
        : formData.condition === "Good"
        ? 0.92
        : 0.82;

    const historyMultiplier =
      formData.accidentHistory === "None (Original Paint & Clean CR)"
        ? 1.0
        : 0.88;

    const rawCenter = Math.max(
      3800000,
      Math.round(
        (baseRecentLkr * ageFactor - mileagePenalty) *
          conditionMultiplier *
          historyMultiplier
      )
    );

    const cashOffer = Math.round(rawCenter / 50000) * 50000;
    const tradeInOffer = Math.round((rawCenter * 1.05) / 50000) * 50000;
    const leaseTransferBonus = Math.round(tradeInOffer - cashOffer);

    return {
      cashOffer,
      tradeInOffer,
      leaseTransferBonus,
    };
  }, [
    formData.year,
    formData.make,
    formData.model,
    formData.mileage,
    formData.condition,
    formData.accidentHistory,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);
    setTimeout(() => {
      setIsCalculating(false);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 400);
  };

  const handleReset = () => {
    setSubmitted(false);
  };

  return (
    <div className="relative min-h-screen bg-telemetry-grid text-zinc-100 pb-20 overflow-hidden">
      <SectionAutomotiveCornerAccents />
      {/* HERO BANNER */}
      <section className="relative overflow-hidden bg-[#0B0D10] text-white py-14 lg:py-16">
        <HeroAutomotiveBackdrop />
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18181B] border border-zinc-700 text-zinc-200 text-xs font-bold uppercase tracking-wider">
              <BadgeDollarSign className="w-4 h-4 text-[#DC2626]" />
              Guaranteed 7-Day Sri Lankan LKR Valuation Certificate
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Sell or Exchange Your Vehicle{" "}
              <span className="text-[#DC2626]">in Sri Lanka</span>
            </h1>
            <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
              Trading in your registered Suzuki Wagon R, Toyota Hilux, Aqua GR Sport,
              Honda Vezel, or Nissan Navara? Get an instant Sri Lankan market
              valuation in LKR with same-day bank transfer or lease settlement.
            </p>
          </div>

          {/* 3-Step Process Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#18181B] border border-zinc-800 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#DC2626]/20 text-[#DC2626] flex items-center justify-center shrink-0 font-extrabold">
                1
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">
                  Enter YOM, Plate &amp; Mileage (km)
                </h2>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  Provide your vehicle make, model, YOM, and Sri Lankan
                  registration series (e.g. CBH / CBL / CAA).
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#18181B] border border-zinc-800 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#DC2626]/20 text-[#DC2626] flex items-center justify-center shrink-0 font-extrabold">
                2
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">
                  Lock In Your Official LKR Offer
                </h2>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  Receive both a direct Cash Buyout offer and a boosted Vehicle
                  Exchange Credit toward any showroom car.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#18181B] border border-zinc-800 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#DC2626]/20 text-[#DC2626] flex items-center justify-center shrink-0 font-extrabold">
                3
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">
                  Same-Day RTGS / Lease Settlement
                </h2>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  We handle existing finance company settlements (PLC, LB, LOLC)
                  and RMV MTA-6 transfer paperwork on the spot.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="hairline-divider" />

      {/* MAIN VALUATION SECTION */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 7 COLUMNS: Valuation Submission Form OR Official Certificate */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="trade-in-certificate"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  role="status"
                  aria-live="polite"
                  className="bg-[#18181B] rounded-2xl border-2 border-[#DC2626] p-6 sm:p-8 shadow-2xl space-y-6"
                >
                <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-6">
                  <div className="flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-[#DC2626]/20 text-[#DC2626] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                        Colombo Valuation Certificate #PR-LK-8924
                      </span>
                      <h2 className="text-2xl font-extrabold text-white">
                        Your Official LKR Offer Is Ready!
                      </h2>
                      <p className="text-xs text-[#9CA3AF]">
                        Prepared for {formData.fullName} ({formData.phone})
                      </p>
                    </div>
                  </div>
                </div>

                {/* Vehicle Summary Banner */}
                <div className="p-4 rounded-xl bg-[#0B0D10] border border-zinc-800 text-white flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-[#9CA3AF] uppercase font-semibold">
                      Appraised Sri Lankan Vehicle
                    </span>
                    <h3 className="text-lg font-extrabold">
                      YOM {formData.year} {formData.make} {formData.model}{" "}
                      {formData.trim}
                    </h3>
                    <p className="text-xs text-[#9CA3AF] mt-0.5">
                      {formatNumber(Number(formData.mileage))} km •{" "}
                      {formData.condition} Condition •{" "}
                      {formData.accidentHistory}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#DC2626]/20 border border-[#DC2626]/40 text-white text-xs font-bold">
                    Valid 7 Days at Colombo 07
                  </span>
                </div>

                {/* Offer Comparison Boxes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-[#0B0D10] border-2 border-[#DC2626] space-y-2">
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#DC2626]">
                      <Sparkles className="w-3.5 h-3.5" /> Recommended Exchange
                      Value
                    </span>
                    <p className="text-2xl sm:text-3xl font-extrabold text-white">
                      {formatLkrFull(valuationEstimate.tradeInOffer)}
                    </p>
                    <p className="text-xs text-[#9CA3AF]">
                      ({formatLkrMillions(valuationEstimate.tradeInOffer)}) —
                      Includes{" "}
                      <strong className="text-white">
                        +{formatLkrFull(valuationEstimate.leaseTransferBonus)}
                      </strong>{" "}
                      Prime Road Exchange Bonus toward any showroom vehicle.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#0B0D10] border border-zinc-800 space-y-2">
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#9CA3AF]">
                      <Banknote className="w-3.5 h-3.5 text-[#DC2626]" /> Direct
                      Cash Purchase
                    </span>
                    <p className="text-2xl sm:text-3xl font-extrabold text-white">
                      {formatLkrFull(valuationEstimate.cashOffer)}
                    </p>
                    <p className="text-xs text-[#9CA3AF]">
                      ({formatLkrMillions(valuationEstimate.cashOffer)}) — Sell
                      outright to Prime Road Colombo with same-day RTGS/SLIPS
                      bank transfer.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-zinc-700 text-xs font-bold text-[#9CA3AF] hover:text-white hover:bg-[#0B0D10] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Value Another Vehicle
                  </button>

                  <Link
                    href="/#inventory"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white text-xs font-bold shadow-lg shadow-[#DC2626]/20"
                  >
                    Apply Toward Colombo Showroom Stock
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="trade-in-form"
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                method="post"
                onSubmit={handleSubmit}
                aria-labelledby="valuation-form-heading"
                className="bg-[#18181B] rounded-2xl border border-zinc-800 p-6 sm:p-8 shadow-lg space-y-7"
              >
                <div className="border-b border-zinc-800 pb-4">
                  <h2
                    id="valuation-form-heading"
                    className="text-xl sm:text-2xl font-extrabold text-white"
                  >
                    Sri Lankan Vehicle Valuation Form
                  </h2>
                  <p className="text-sm text-[#9CA3AF] mt-1">
                    Enter your vehicle specifications below to watch your live
                    LKR market appraisal update in real time.
                  </p>
                </div>

                {/* Step 1: Vehicle Details */}
                <fieldset className="space-y-4">
                  <legend className="text-xs font-extrabold uppercase tracking-wider text-[#DC2626] mb-2">
                    1. Vehicle Information
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="val-year"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        Year of Manufacture (YOM){" "}
                        <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="val-year"
                        name="year"
                        required
                        value={formData.year}
                        onChange={(e) =>
                          setFormData({ ...formData, year: e.target.value })
                        }
                        className="w-full h-11 px-3 py-[11px] leading-5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626] cursor-pointer"
                      >
                        {[
                          "2024",
                          "2023",
                          "2022",
                          "2021",
                          "2020",
                          "2019",
                          "2018",
                          "2017",
                          "2016",
                          "2015",
                        ].map((yr) => (
                          <option key={yr} value={yr}>
                            {yr}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="val-make"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        Make <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="val-make"
                        name="make"
                        type="text"
                        required
                        placeholder="e.g. Toyota, Suzuki, Honda"
                        value={formData.make}
                        onChange={(e) =>
                          setFormData({ ...formData, make: e.target.value })
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="val-model"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        Model <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="val-model"
                        name="model"
                        type="text"
                        required
                        placeholder="e.g. Wagon R, Hilux, Vezel"
                        value={formData.model}
                        onChange={(e) =>
                          setFormData({ ...formData, model: e.target.value })
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="val-trim"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        Grade / Trim
                      </label>
                      <input
                        id="val-trim"
                        name="trim"
                        type="text"
                        placeholder="e.g. FZ Safety, WxB, Z Grade"
                        value={formData.trim}
                        onChange={(e) =>
                          setFormData({ ...formData, trim: e.target.value })
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="val-mileage"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        Odometer Mileage (km) <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="val-mileage"
                        name="mileage"
                        type="text"
                        inputMode="numeric"
                        required
                        placeholder="e.g. 42000"
                        value={formData.mileage}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            mileage: e.target.value.replace(/[^\d]/g, ""),
                          })
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="val-vin"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        RMV Plate Number (e.g. CBH-xxxx)
                      </label>
                      <input
                        id="val-vin"
                        name="vinOrPlate"
                        type="text"
                        autoCapitalize="characters"
                        autoCorrect="off"
                        spellCheck={false}
                        placeholder="CBH-4821"
                        value={formData.vinOrPlate}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            vinOrPlate: e.target.value.toUpperCase(),
                          })
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Step 2: Condition & History */}
                <fieldset className="space-y-4 pt-2 border-t border-zinc-800">
                  <legend className="text-xs font-extrabold uppercase tracking-wider text-[#DC2626] mb-2">
                    2. Vehicle Condition &amp; CR History
                  </legend>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-2">
                      Overall Exterior, Interior &amp; Hybrid Battery Condition{" "}
                      <span aria-hidden="true">*</span>
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {(
                        [
                          {
                            label: "Excellent",
                            desc: "Mint condition, agent service records",
                          },
                          {
                            label: "Very Good",
                            desc: "Clean interior, minor normal use",
                          },
                          {
                            label: "Good",
                            desc: "Minor touch-ups or tyre wear",
                          },
                          {
                            label: "Fair",
                            desc: "Needs mechanical or paint work",
                          },
                        ] as const
                      ).map((c) => {
                        const active = formData.condition === c.label;
                        return (
                          <label
                            key={c.label}
                            className={`p-3 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                              active
                                ? "bg-[#DC2626]/15 border-[#DC2626] ring-2 ring-[#DC2626]/20"
                                : "bg-[#0B0D10] border-zinc-800 hover:border-zinc-700"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-extrabold text-white">
                                {c.label}
                              </span>
                              <input
                                type="radio"
                                name="condition"
                                value={c.label}
                                checked={active}
                                onChange={() =>
                                  setFormData({
                                    ...formData,
                                    condition: c.label,
                                  })
                                }
                                className="accent-[#DC2626]"
                              />
                            </div>
                            <span className="text-[11px] text-[#9CA3AF] mt-1 leading-tight">
                              {c.desc}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="val-history"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        Accident / CR Book History
                      </label>
                      <select
                        id="val-history"
                        name="accidentHistory"
                        value={formData.accidentHistory}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            accidentHistory: e.target.value,
                          })
                        }
                        className="w-full h-11 px-3 py-[11px] leading-5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626] cursor-pointer"
                      >
                        <option value="None (Original Paint & Clean CR)">
                          1st/2nd Owner • Original Paint &amp; Clean CR
                        </option>
                        <option value="Minor Cosmetic Claim">
                          Minor Bumper/Panel Touch-Up (Clean CR)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="val-intent"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        Preferred Offer Type
                      </label>
                      <select
                        id="val-intent"
                        name="intent"
                        value={formData.intent}
                        onChange={(e) =>
                          setFormData({ ...formData, intent: e.target.value })
                        }
                        className="w-full h-11 px-3 py-[11px] leading-5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626] cursor-pointer"
                      >
                        <option value="Exchange Toward a PRIME ROAD Vehicle">
                          Exchange Toward a PRIME ROAD Vehicle
                        </option>
                        <option value="Sell Outright for Same-Day Cash">
                          Sell Outright for Same-Day LKR Cash
                        </option>
                        <option value="Show Me Both Offers">
                          Show Me Both Exchange &amp; Cash Offers
                        </option>
                      </select>
                    </div>
                  </div>
                </fieldset>

                {/* Step 3: Contact Info */}
                <fieldset className="space-y-4 pt-2 border-t border-zinc-800">
                  <legend className="text-xs font-extrabold uppercase tracking-wider text-[#DC2626] mb-2">
                    3. Owner Contact Details
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="val-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="val-name"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Dilshan Fernando"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="val-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        Email Address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="val-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="dilshan@example.lk"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="val-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        Mobile / WhatsApp Number <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="val-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="077 123 4567"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="val-city"
                        className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                      >
                        City / District
                      </label>
                      <input
                        id="val-city"
                        name="cityOrDistrict"
                        type="text"
                        placeholder="Colombo / Kandy / Galle / Negombo"
                        value={formData.cityOrDistrict}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            cityOrDistrict: e.target.value,
                          })
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="val-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                    >
                      Service History &amp; Extras (Optional)
                    </label>
                    <textarea
                      id="val-notes"
                      name="notes"
                      rows={2}
                      placeholder="E.g., Maintained at Toyota Lanka / Stafford Motors / AMW, new tyres..."
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      className="w-full p-3 rounded-xl bg-[#0B0D10] border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                    />
                  </div>
                </fieldset>

                <button
                  type="submit"
                  disabled={isCalculating}
                  className="w-full py-4 px-6 rounded-xl bg-[#DC2626] hover:bg-red-700 disabled:opacity-60 text-white font-bold text-sm shadow-lg shadow-[#DC2626]/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <FileCheck2 className="w-5 h-5" />
                  {isCalculating
                    ? "Generating LKR Valuation Certificate..."
                    : "Lock In My Official LKR Valuation Offer"}
                </button>
              </motion.form>
            )}
            </AnimatePresence>
          </div>

          {/* RIGHT 5 COLUMNS: Real-Time Sri Lankan LKR Market Valuation Preview Card */}
          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="bg-[#18181B] text-white rounded-2xl p-6 sm:p-7 shadow-xl border border-zinc-800 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Sri Lankan Market
                    Estimator
                  </span>
                  <h2 className="text-xl font-extrabold text-white mt-0.5">
                    YOM {formData.year} {formData.make || "Vehicle"}{" "}
                    {formData.model}
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#0B0D10] border border-zinc-800 text-[#9CA3AF] text-xs font-bold">
                  {formData.condition}
                </span>
              </div>

              {/* Estimated Trade-In vs Cash Range in LKR */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#0B0D10] border-2 border-[#DC2626]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                      Estimated Exchange Credit
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#DC2626] text-white">
                      +5% Exchange Bonus
                    </span>
                  </div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    {formatLkrFull(valuationEstimate.tradeInOffer)}
                  </p>
                  <p className="text-xs text-[#9CA3AF] mt-1">
                    ({formatLkrMillions(valuationEstimate.tradeInOffer)}) —
                    Includes{" "}
                    <strong className="text-white">
                      +{formatLkrFull(valuationEstimate.leaseTransferBonus)}
                    </strong>{" "}
                    trade-in allowance
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#0B0D10] border border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                      Direct Cash Buyout Offer
                    </span>
                    <p className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                      {formatLkrFull(valuationEstimate.cashOffer)}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#DC2626]">
                    Same-Day RTGS
                  </span>
                </div>
              </div>

              {/* Why Trade with PrimeRoad Sri Lanka */}
              <div className="space-y-3 pt-2 border-t border-zinc-800 text-xs text-[#9CA3AF]">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">
                      Direct Cash Purchase Available:
                    </strong>{" "}
                    We buy clean 1st &amp; 2nd-owner Sri Lankan vehicles outright
                    even if you aren&apos;t exchanging.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">
                      Existing Lease Settlement:
                    </strong>{" "}
                    Have an ongoing lease with PLC, LB Finance, or LOLC? We
                    settle the balance directly and pay you the equity.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">
                      30-Minute Colombo 07 Inspection:
                    </strong>{" "}
                    Quick physical &amp; OBD scan verification at our Baudhaloka
                    Mawatha showroom.
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
