import React from "react";

/**
 * 1. Hero Section Background Overlay:
 * - Diagonal wind-tunnel airflow SVG streamlines fading into #0B0D10
 * - Soft #DC2626 radial spotlight behind the right-side performance car cutout
 * - Low-opacity (5%-8%) tachometer gauge arc in the top-left corner
 */
export function HeroAutomotiveBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0 select-none"
    >
      {/* Vignette fade so carbon-fiber micro-weave blends smoothly into #0B0D10 edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D10]/75 via-transparent to-[#0B0D10]" />

      {/* Soft #DC2626 radial spotlight behind the right-side performance car cutout */}
      <div
        className="absolute top-1/2 right-[-6%] -translate-y-1/2 w-[640px] h-[540px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(220, 38, 38, 0.55) 0%, rgba(220, 38, 38, 0.14) 48%, rgba(11, 13, 16, 0) 75%)",
        }}
      />

      {/* Diagonal Wind-Tunnel Airflow SVG Streamlines fading into #0B0D10 */}
      <svg
        viewBox="0 0 1440 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="airflow-gray" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0B0D10" stopOpacity="0" />
            <stop offset="35%" stopColor="#9CA3AF" stopOpacity="0.07" />
            <stop offset="70%" stopColor="#9CA3AF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0B0D10" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="airflow-red" x1="10%" y1="90%" x2="95%" y2="10%">
            <stop offset="0%" stopColor="#0B0D10" stopOpacity="0" />
            <stop offset="45%" stopColor="#DC2626" stopOpacity="0.14" />
            <stop offset="80%" stopColor="#DC2626" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0B0D10" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Diagonal aerodynamic wind-tunnel streamlines sweeping up and right */}
        <path
          d="M-120 620 C 320 560, 620 340, 1520 110"
          stroke="url(#airflow-gray)"
          strokeWidth="1.5"
        />
        <path
          d="M-80 670 C 400 590, 740 370, 1560 175"
          stroke="url(#airflow-red)"
          strokeWidth="2"
          strokeDasharray="14 10"
        />
        <path
          d="M60 720 C 520 610, 860 390, 1580 245"
          stroke="url(#airflow-gray)"
          strokeWidth="1.25"
        />
        <path
          d="M-150 490 C 260 440, 640 230, 1480 40"
          stroke="url(#airflow-gray)"
          strokeWidth="1"
          strokeDasharray="6 12"
        />
        <path
          d="M200 740 C 680 630, 990 450, 1600 320"
          stroke="url(#airflow-red)"
          strokeWidth="1.25"
        />
      </svg>

      {/* Top-Left Corner Decorative Tachometer Gauge Arc (6% opacity) */}
      <TachometerCornerSvg className="absolute -top-20 -left-20 w-[440px] h-[440px] opacity-[0.07]" />

      {/* Bottom-Left Aerodynamic Road Perspective Lines (6% opacity) */}
      <AerodynamicRoadPerspectiveSvg className="absolute bottom-0 left-0 w-[560px] h-[220px] opacity-[0.06]" />
    </div>
  );
}

/**
 * 3. Decorative Automotive SVG Accents for Main Inventory & Inner Pages:
 * Low-opacity (5%-8%) vector outlines of a tachometer gauge arc and
 * aerodynamic road perspective lines in #9CA3AF and #DC2626 in the background corners.
 */
export function SectionAutomotiveCornerAccents() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0 select-none"
    >
      {/* Top-Right Tachometer RPM Gauge Arc Outline (7% opacity) */}
      <TachometerCornerSvg className="absolute -top-24 -right-24 w-[480px] h-[480px] opacity-[0.07] rotate-90" />

      {/* Bottom-Right Aerodynamic Road Perspective Lines (6% opacity) */}
      <AerodynamicRoadPerspectiveSvg className="absolute bottom-0 right-0 w-[640px] h-[260px] opacity-[0.065] scale-x-[-1]" />

      {/* Bottom-Left Aerodynamic Road Perspective Lines (5% opacity) */}
      <AerodynamicRoadPerspectiveSvg className="absolute bottom-0 left-0 w-[520px] h-[210px] opacity-[0.05]" />
    </div>
  );
}

export function TachometerCornerSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer Precision Telemetry Ring */}
      <circle
        cx="200"
        cy="200"
        r="175"
        stroke="#9CA3AF"
        strokeWidth="1.5"
        strokeDasharray="4 8"
      />
      {/* Main Tachometer Arc (Normal RPM Zone in #9CA3AF) */}
      <path
        d="M 62 288 A 164 164 0 1 1 298 68"
        stroke="#9CA3AF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Redline RPM Zone Arc (7000-9000 RPM in #DC2626) */}
      <path
        d="M 298 68 A 164 164 0 0 1 356 248"
        stroke="#DC2626"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Inner Concentric Telemetry Arc */}
      <circle
        cx="200"
        cy="200"
        r="134"
        stroke="#9CA3AF"
        strokeWidth="1"
        strokeDasharray="18 10"
      />
      {/* Major RPM Graduation Tick Marks */}
      <g stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
        <line x1="74" y1="276" x2="92" y2="264" />
        <line x1="48" y1="210" x2="70" y2="208" />
        <line x1="60" y1="138" x2="80" y2="148" />
        <line x1="104" y1="78" x2="118" y2="96" />
        <line x1="172" y1="46" x2="176" y2="68" />
        <line x1="244" y1="50" x2="238" y2="72" />
      </g>
      {/* Redline Major RPM Tick Marks */}
      <g stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round">
        <line x1="304" y1="86" x2="288" y2="102" />
        <line x1="342" y1="146" x2="320" y2="154" />
        <line x1="352" y1="216" x2="330" y2="214" />
      </g>
      {/* Center Pivot & Needle Outline */}
      <circle cx="200" cy="200" r="16" stroke="#9CA3AF" strokeWidth="1.5" />
      <path
        d="M 200 200 L 312 118"
        stroke="#DC2626"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AerodynamicRoadPerspectiveSvg({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 600 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Perspective Vanishing-Point Road Grid & Apex Curbs */}
      <path
        d="M 0 240 L 290 24 M 80 240 L 305 24 M 180 240 L 320 24 M 310 240 L 335 24 M 460 240 L 355 24"
        stroke="#9CA3AF"
        strokeWidth="1.25"
      />
      {/* Aerodynamic Red Apex & Slipstream Line */}
      <path
        d="M 130 240 L 312 24"
        stroke="#DC2626"
        strokeWidth="2"
        strokeDasharray="12 8"
      />
      {/* Horizontal Perspective Distance Markers */}
      <line x1="20" y1="210" x2="440" y2="210" stroke="#9CA3AF" strokeWidth="1" />
      <line x1="90" y1="165" x2="415" y2="165" stroke="#9CA3AF" strokeWidth="1" />
      <line x1="155" y1="120" x2="388" y2="120" stroke="#9CA3AF" strokeWidth="0.85" />
      <line x1="215" y1="78" x2="368" y2="78" stroke="#DC2626" strokeWidth="1" />
    </svg>
  );
}
