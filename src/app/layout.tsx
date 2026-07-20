import type { Metadata, Viewport } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/site/Navbar";
import { OrganizationJsonLd } from "./OrganizationJsonLd";
import { SITE_DESCRIPTION, SITE_TITLE, siteMetadataBase } from "@/data/siteMeta";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteMetadataBase(),
  title: {
    default: SITE_TITLE,
    template: "%s | SCS Nova",
  },
  description: SITE_DESCRIPTION,
  applicationName: "SCS Nova",
  category: "technology",
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "SCS Nova",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/logo.png",
        width: 320,
        height: 320,
        alt: "SCS Nova / Cauris mark",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SCS Nova",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f8fa",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${outfit.variable}`}>
      <body className="min-h-screen bg-nova-paper font-sans text-nova-ink antialiased">
        <OrganizationJsonLd />
        <div className="cauris-ambient" aria-hidden>
          <div className="cauris-grid" />
          <div className="cauris-vignette" />
          <div className="cauris-grain" />
        </div>
        <Navbar />
        <main className="relative">{children}</main>
      </body>
    </html>
  );
}
