import Link from "next/link";
import { ThinkTankBuildingPhoto, ThinkTankLogoCard } from "./ThinkTankBrandCards";
import { ttBtnOutline, ttBtnPrimary } from "./thinkTankUi";

export function ThinkTankHero() {
  return (
    <section id="hero" className="border-b border-white/10 bg-[#0a0a0a] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <div className="mx-auto grid max-w-[90rem] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)_minmax(0,1fr)] lg:items-center lg:gap-6">
        <div className="order-2 flex justify-center lg:order-1">
          <ThinkTankLogoCard />
        </div>

        <div className="order-1 text-center lg:order-2">
          <h1 className="font-display leading-[0.82] tracking-[0.02em] text-transparent">
            <span className="tt-work-fill block text-[clamp(4.5rem,22vw,11rem)]">WORK</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm font-semibold uppercase tracking-[0.12em] text-white/80 sm:text-base">
            Smarter in Harford County&apos;s hi-tech coworking hub.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="#contact" className={ttBtnPrimary}>
              Schedule a Tour
            </Link>
            <Link href="#membership" className={ttBtnOutline}>
              Explore Workspaces
            </Link>
          </div>
        </div>

        <div className="order-3 flex justify-center lg:justify-end">
          <div className="w-full max-w-[220px] sm:max-w-[260px]">
            <ThinkTankBuildingPhoto />
          </div>
        </div>
      </div>
    </section>
  );
}
