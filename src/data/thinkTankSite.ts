export const THINK_TANK_SITE = {
  name: "Think Tank Cowork",
  tagline: "Harford County's first hi-tech coworking community",
  est: "2024",
  location: "Bel Air, Maryland",
  phone: "410-844-4400",
  phoneTel: "+14108444400",
  email: "info@thinktankcowork.com",
  address: {
    line1: "201 Centreville Rd, Suite 106",
    city: "Bel Air",
    state: "MD",
    zip: "21014",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/think-tank-cowork",
    facebook: "https://www.facebook.com/thinktankcowork",
    instagram: "https://www.instagram.com/thinktankcowork",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=201+Centreville+Rd+Suite+106+Bel+Air+MD+21014",
} as const;

export const THINK_TANK_NAV = [
  { label: "Membership", href: "#membership" },
  { label: "Events", href: "#events" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const THINK_TANK_FEATURES = [
  {
    title: "Bel Air, MD",
    description: "Proudly local. Built for you.",
    icon: "pin" as const,
  },
  {
    title: "Minutes to Aberdeen Proving Ground",
    description: "Mission ready. Work ready.",
    icon: "shield" as const,
  },
  {
    title: "Near Downtown Bel Air & I-95",
    description: "Connected to what matters.",
    icon: "route" as const,
  },
  {
    title: "24/7 Member Access",
    description: "Work on your schedule.",
    icon: "clock" as const,
  },
  {
    title: "Free Parking",
    description: "Always included.",
    icon: "parking" as const,
  },
] as const;

export const THINK_TANK_WORKSPACES = [
  {
    title: "Private Offices",
    tagline: "Your space. Your way.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Meeting Rooms",
    tagline: "Meet. Present. Impress.",
    image:
      "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Day Pass",
    tagline: "Flexible access when you need it.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Virtual Office / Mail Address",
    tagline: "A professional presence.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Reception / Live Answering",
    tagline: "We answer. You impress.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
  },
] as const;

export const THINK_TANK_MARQUEE_WORDS = [
  "Ideas",
  "Innovation",
  "Focus",
  "Growth",
  "Community",
] as const;

export const THINK_TANK_GALLERY = [
  {
    alt: "Open coworking lounge with modern seating",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    span: "lg" as const,
  },
  {
    alt: "Bright desk area with natural light",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
    span: "sm" as const,
  },
  {
    alt: "Conference room ready for presentations",
    image:
      "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=800&q=80",
    span: "sm" as const,
  },
  {
    alt: "Collaborative team at a shared table",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    span: "sm" as const,
  },
  {
    alt: "Private office with glass walls",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80",
    span: "sm" as const,
  },
  {
    alt: "Member café and refreshment area",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
    span: "sm" as const,
  },
] as const;

export const THINK_TANK_IMAGES = {
  heroInterior:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85",
  buildingExterior:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
  belAirScenery:
    "https://images.unsplash.com/photo-1501596512657-43014e7a4ecc?auto=format&fit=crop&w=1200&q=80",
  loungeVertical:
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80",
  community:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
} as const;
