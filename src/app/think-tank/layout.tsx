import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import type { ReactNode } from "react";
import "./think-tank.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-think-tank-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-think-tank-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Think Tank Cowork — Bel Air, Maryland",
  description:
    "Harford County's first hi-tech coworking community. Private offices, meeting rooms, day passes, virtual office, and 24/7 member access in Bel Air, MD.",
  openGraph: {
    title: "Think Tank Cowork",
    description: "Work smarter in Harford County's hi-tech coworking hub.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function ThinkTankLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`think-tank-site fixed inset-0 z-[100] overflow-y-auto bg-[#0a0a0a] font-sans text-white antialiased ${bebas.variable} ${inter.variable}`}
    >
      {children}
    </div>
  );
}
