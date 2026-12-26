"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/raven", label: "Book One" },
  { href: "/saga", label: "Saga" },
  { href: "/studio", label: "Studio" },
  { href: "/demo", label: "Demos" },
] as const;

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-glass-header pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-7 lg:px-10">
        <Link href="/" className="min-w-0">
          <span className="block text-[13px] font-semibold tracking-[0.18em] text-zinc-50 sm:text-sm">
            SCSNOVA
          </span>
          <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-cauris-dawn/90">
            RAVEN
          </span>
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-1 sm:gap-2" aria-label="Primary">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-11 items-center rounded-full px-3 py-2 text-[12px] font-medium transition-colors sm:text-[13px] ${
                  active
                    ? "bg-white/[0.06] text-zinc-50 ring-1 ring-cauris-gold/25"
                    : "text-zinc-300 hover:text-cauris-dawn"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
