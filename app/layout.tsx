import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import MotionProvider from "@/components/MotionProvider";

const michroma = localFont({
  src: "./fonts/michroma.woff2",
  weight: "400",
  variable: "--font-michroma",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0B0D10",
};

export const metadata: Metadata = {
  title: "PRIME ROAD | Certified Luxury, Hybrid & Electric Dealership",
  description:
    "Browse 14+ inspected luxury sedans, SUVs, hybrids, and electric vehicles in Sri Lanka with live filtering, interactive leasing calculators, and instant LKR trade-in valuation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${michroma.variable} ${dmSans.variable} overflow-x-hidden`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#0B0D10] text-zinc-100 font-sans overflow-x-hidden"
      >
        <MotionProvider>
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
