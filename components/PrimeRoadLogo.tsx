import React from "react";

interface PrimeRoadLogoProps {
  variant?: "horizontal" | "stacked";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

export function PrimeRoadCarMark({ className = "w-14 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Right-Half Car Silhouette (Roof, Windshield, Mirror, Headlight, Grille & Bumper) */}
      <g stroke="currentColor" strokeOpacity="0.78" strokeLinecap="round" strokeLinejoin="round">
        {/* Roofline & A-pillar */}
        <path
          d="M72 16H118C136 16 144 21 154 41"
          strokeWidth="4.5"
        />
        {/* Windshield */}
        <path
          d="M101 24H122C132 24 138 28 145 43H103"
          strokeWidth="4"
        />
        {/* Side Mirror */}
        <path
          d="M154 41L168 38C173 37 176 41 174 46C172 50 165 50 158 49"
          strokeWidth="4"
        />
        {/* Right Fender, Hood & Wheel */}
        <path
          d="M155 49C168 57 175 72 175 94V109C175 114 171 117 164 117H147C141 117 138 114 138 109V103"
          strokeWidth="4.5"
        />
        {/* Hood Crease */}
        <path d="M148 53L131 64" strokeWidth="4" />
        {/* Aggressive Right Headlight */}
        <path
          d="M167 66C157 65 144 68 134 75C139 81 151 82 161 77C166 75 168 70 167 66Z"
          strokeWidth="4.2"
        />
        {/* Center Grille */}
        <path
          d="M95 73H125L120 85C116 88 106 89 96 88"
          strokeWidth="4"
        />
        {/* Lower Bumper & Splitter */}
        <path
          d="M84 96H112C122 96 127 104 136 105C148 106 160 100 171 95"
          strokeWidth="4.2"
        />
      </g>

      {/* Bold PR Monogram */}
      <g stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        {/* P outer & inner bowl */}
        <path d="M26 70L45 22H78C92 22 97 30 93 41C89 51 77 56 62 56H42" />
        <path d="M47 44L53 31H73C79 31 82 34 80 39C78 43 73 44 66 44H47Z" strokeWidth="4.5" />
        {/* R flowing leg & kick */}
        <path d="M18 114L33 77C39 64 49 58 67 58C82 58 88 64 85 73C82 81 74 85 65 86L93 114H71L50 91C43 91 38 96 34 105L30 114H18Z" />
      </g>
    </svg>
  );
}

export default function PrimeRoadLogo({
  variant = "horizontal",
  size = "md",
  showTagline = false,
  className = "",
}: PrimeRoadLogoProps) {
  if (variant === "stacked") {
    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <span
          className={`font-logo uppercase tracking-[0.14em] text-white font-normal ${
            size === "lg"
              ? "text-2xl sm:text-3xl"
              : size === "sm"
              ? "text-sm"
              : "text-lg"
          }`}
        >
          PRIME ROAD
        </span>
        <PrimeRoadCarMark
          className={`text-white mt-2 ${
            size === "lg"
              ? "w-44 h-28"
              : size === "sm"
              ? "w-20 h-12"
              : "w-28 h-16"
          }`}
        />
        {showTagline && (
          <div className="mt-2 flex flex-col items-center">
            <span className="text-sm sm:text-base font-sans text-zinc-200 tracking-wide">
              introducing...
            </span>
            <span className="mt-1.5 w-11 h-1 rounded-full bg-[#DC2626]" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none group ${className}`}>
      <div className="relative flex items-center justify-center px-2.5 py-1.5 rounded-xl bg-[#18181B] border border-zinc-800 group-hover:border-[#DC2626]/60 transition-colors">
        <PrimeRoadCarMark
          className={`text-white transition-transform group-hover:scale-105 ${
            size === "sm" ? "w-10 h-6" : "w-12 h-8"
          }`}
        />
        <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-[#DC2626]" />
      </div>
      <div className="flex flex-col">
        <span
          className={`font-logo uppercase tracking-[0.12em] text-white leading-tight ${
            size === "sm" ? "text-xs sm:text-sm" : "text-sm sm:text-base"
          }`}
        >
          PRIME ROAD
        </span>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="w-4 h-0.5 rounded-full bg-[#DC2626]" />
          <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#9CA3AF]">
            Official Showroom
          </span>
        </div>
      </div>
    </div>
  );
}
