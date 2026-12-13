"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PrimeRoadCarMark } from "@/components/PrimeRoadLogo";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/#inventory", label: "Cars for Sale" },
    { href: "/#hero-search", label: "Search" },
    { href: "/sell-trade", label: "Sell / Trade-In" },
    { href: "/#about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B0D10]/95 backdrop-blur-md border-b border-[#18181B]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-20 flex items-center justify-between gap-4">
        {/* Left: minimalist front-view line-art car icon + PRIME ROAD in Michroma (#FFFFFF) */}
        <Link
          href="/"
          aria-label="PRIME ROAD Home"
          className="inline-flex items-center gap-3.5 group select-none"
        >
          <PrimeRoadCarMark className="w-12 h-8 text-[#FFFFFF] group-hover:text-[#DC2626] transition-colors" />
          <span className="font-logo text-base sm:text-lg tracking-[0.14em] text-[#FFFFFF] uppercase">
            PRIME ROAD
          </span>
        </Link>

        {/* Center: Cars for Sale, Search, Sell / Trade-In, About in DM Sans (#9CA3AF, hover #FFFFFF) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 font-sans"
        >
          {navLinks.map((link) => {
            const isActive =
              link.href === "/sell-trade"
                ? pathname.startsWith("/sell-trade")
                : false;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#FFFFFF]"
                    : "text-[#9CA3AF] hover:text-[#FFFFFF]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: solid bg-[#DC2626] Contact Us button (#FFFFFF text) */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#DC2626]/90 text-[#FFFFFF] font-sans text-sm font-semibold transition-all shadow-lg shadow-[#DC2626]/20 whitespace-nowrap"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2.5 rounded-lg text-[#9CA3AF] hover:text-[#FFFFFF] hover:bg-[#18181B]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#18181B] bg-[#0B0D10] px-4 pt-3 pb-6 space-y-2 font-sans">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-lg text-sm font-medium text-[#9CA3AF] hover:text-[#FFFFFF] hover:bg-[#18181B]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 rounded-lg bg-[#DC2626] text-[#FFFFFF] text-sm font-semibold"
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
