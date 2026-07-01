"use client";

import Link from "next/link";
import { useState } from "react";
import { THINK_TANK_NAV, THINK_TANK_SITE } from "@/data/thinkTankSite";
import { ThinkTankMarquee } from "./ThinkTankMarquee";
import { ttBtnPrimary } from "./thinkTankUi";

export function ThinkTankHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/95 backdrop-blur-md">
      <div className="border-b border-[#c5a059]/20 bg-[#111] px-4 py-2 text-center text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-[#c5a059] sm:text-[0.65rem]">
        {THINK_TANK_SITE.tagline}
      </div>

      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="#hero" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c5a059]/50 bg-[#1a1a1a] text-sm font-bold text-[#c5a059]">
            TT
          </span>
          <span className="hidden text-xs font-bold uppercase tracking-[0.18em] text-white/90 sm:block">
            Think Tank
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {THINK_TANK_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-[#c5a059]"
            >
              {item.label}
            </Link>
          ))}
          <Link href="#contact" className={ttBtnPrimary}>
            Schedule a Tour
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded border border-white/15 lg:hidden"
          aria-expanded={open}
          aria-controls="think-tank-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-0.5 w-5 bg-[#c5a059] transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-[#c5a059] transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-[#c5a059] transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open ? (
        <nav
          id="think-tank-mobile-nav"
          className="border-t border-white/10 bg-black px-4 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="space-y-3">
            {THINK_TANK_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-2 text-sm font-bold uppercase tracking-[0.14em] text-white/85"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="#contact" className={`${ttBtnPrimary} w-full`} onClick={() => setOpen(false)}>
                Schedule a Tour
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}

      <ThinkTankMarquee />
    </header>
  );
}
