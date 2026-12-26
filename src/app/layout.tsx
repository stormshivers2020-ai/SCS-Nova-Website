import type { Metadata, Viewport } from "next";
import Image from "next/image";
import "./globals.css";
import { Navbar } from "@/components/site/Navbar";
import { OrganizationJsonLd } from "./OrganizationJsonLd";
import { SITE_DESCRIPTION, SITE_TITLE, siteMetadataBase } from "@/data/siteMeta";

/** System fonts — next/font/google can hang localhost preview when CDN stalls. */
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
    siteName: "SCSNova",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/raven/covers/book-01-continuity-remains.jpg",
        width: 900,
        height: 1350,
        alt: "RAVEN: Continuity Remains — Book One cover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "SCS Nova",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="font-sans">
      <body className="min-h-screen bg-transparent text-zinc-100 antialiased">
        <OrganizationJsonLd />
        <div
          className="pointer-events-none fixed inset-0 -z-10 min-h-[100dvh] w-full overflow-hidden"
          aria-hidden
        >
          <Image
            src="/raven/art/vast-raven-wings.png"
            alt=""
            aria-hidden={true}
            priority
            fill
            sizes="100vw"
            className="h-full min-h-[100dvh] w-full object-cover opacity-[0.28]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/70" />
        </div>
        <Navbar />
        <main className="relative">{children}</main>
      </body>
    </html>
  );
}
