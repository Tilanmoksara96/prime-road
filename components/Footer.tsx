import React from "react";
import Link from "next/link";
import { PrimeRoadCarMark } from "@/components/PrimeRoadLogo";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Award,
  Sparkles,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#0B0D10] text-[#9CA3AF] border-t border-[#18181B]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <PrimeRoadCarMark className="w-11 h-7 text-[#FFFFFF]" />
              <span className="font-logo text-base tracking-[0.14em] text-[#FFFFFF] uppercase">
                PRIME ROAD
              </span>
            </Link>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Sri Lanka&apos;s premier showroom for JAAI-certified unregistered
              Japan imports and 1st-owner vehicles. Instant LKR trade-in
              valuations and on-site leasing facilities.
            </p>
            <div className="flex items-center gap-3 pt-1 text-xs text-[#FFFFFF] font-medium">
              <span className="inline-flex items-center gap-1.5 bg-[#18181B] border border-[#9CA3AF]/20 px-3 py-1.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" /> JAAI &amp;
                RMV Verified History
              </span>
            </div>
          </div>

          {/* Quick Inventory Links */}
          <div>
            <h3 className="text-xs font-logo uppercase tracking-wider text-[#FFFFFF] mb-4">
              Colombo Showroom
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#inventory"
                  className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors"
                >
                  All Certified Vehicles (14)
                </Link>
              </li>
              <li>
                <Link
                  href="/#inventory"
                  className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors"
                >
                  Toyota Raize, Aqua GR Sport, Hilux &amp; Land Cruiser
                </Link>
              </li>
              <li>
                <Link
                  href="/#inventory"
                  className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors"
                >
                  Suzuki Wagon R FZ, Swift 1.2 GLX &amp; Alto Works
                </Link>
              </li>
              <li>
                <Link
                  href="/#inventory"
                  className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors"
                >
                  Honda Vezel e:HEV &amp; Civic Type R (FL5)
                </Link>
              </li>
              <li>
                <Link
                  href="/#inventory"
                  className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors"
                >
                  Nissan Navara Calibre E, Kicks e-POWER &amp; Copen GR Sport
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-logo uppercase tracking-wider text-[#FFFFFF] mb-4">
              Sri Lankan Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/sell-trade"
                  className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors"
                >
                  Sell or Exchange Your Vehicle (LKR)
                </Link>
              </li>
              <li>
                <Link
                  href="/cars/toyota-raize-z-turbo-2023"
                  className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors"
                >
                  Sri Lankan Leasing &amp; Finance Estimator
                </Link>
              </li>
              <li>
                <Link
                  href="/cars/honda-vezel-z-play-ehev-2024"
                  className="text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors"
                >
                  Schedule a Colombo Test Drive
                </Link>
              </li>
              <li className="flex items-center gap-2 text-[#9CA3AF] pt-1">
                <Award className="w-4 h-4 text-[#DC2626] shrink-0" />
                <span>Same-Day RMV Transfer &amp; Leasing</span>
              </li>
              <li className="flex items-center gap-2 text-[#9CA3AF]">
                <Sparkles className="w-4 h-4 text-[#DC2626] shrink-0" />
                <span>Hybrid Battery Health Diagnostic Report</span>
              </li>
            </ul>
          </div>

          {/* Showroom Contact */}
          <div>
            <h3 className="text-xs font-logo uppercase tracking-wider text-[#FFFFFF] mb-4">
              Showroom &amp; Hours
            </h3>
            <ul className="space-y-3 text-sm text-[#9CA3AF]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                <span>No. 240 Baudhaloka Mawatha, Colombo 07, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#DC2626] shrink-0" />
                <a
                  href="tel:+94763037470"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  +94 76 303 7470
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#DC2626] shrink-0" />
                <a
                  href="https://wa.me/94763037470"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  WhatsApp Showroom Concierge
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#DC2626] shrink-0" />
                <a
                  href="mailto:sales@primeroad.lk"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  sales@primeroad.lk
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#FFFFFF] font-medium">
                    Mon –Sun: 9:00 AM – 7:30 PM
                  </p>
                  <p className="text-xs text-[#9CA3AF]">
                    Open on Poya &amp; Weekends by Appointment
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#18181B] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p>© 2026 PRIME ROAD Motors (Pvt) Ltd — Colombo, Sri Lanka.</p>
          <div className="flex items-center gap-6">
            <span>JAAI Auction Sheet Verified</span>
            <span>Partnered with PLC, LB Finance &amp; LOLC</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
