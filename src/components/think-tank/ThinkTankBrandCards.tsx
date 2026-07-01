import Image from "next/image";
import { THINK_TANK_IMAGES, THINK_TANK_SITE } from "@/data/thinkTankSite";

export function ThinkTankLogoCard() {
  return (
    <div className="flex flex-col items-center rounded border border-[#c5a059]/30 bg-[#141414] p-4 text-center sm:p-5">
      <div className="relative mb-3 h-16 w-16 sm:h-20 sm:w-20">
        <div className="absolute inset-0 rounded-full border-2 border-[#c5a059]/60 bg-[#1a1a1a]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 64 64" className="h-10 w-10 text-[#c5a059]" aria-hidden>
            <path
              fill="currentColor"
              d="M32 8c-1 0-2 .4-2.6 1.2L18 24.5V44c0 1.1.9 2 2 2h24c1.1 0 2-.9 2-2V24.5L34.6 9.2C34 8.4 33 8 32 8zm0 6.2L42 26v16H22V26L32 14.2z"
            />
            <circle cx="32" cy="30" r="4" fill="#c5a059" />
          </svg>
        </div>
      </div>
      <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#c5a059]">Bel Air Maryland</p>
      <p className="mt-1 font-display text-2xl uppercase tracking-[0.08em] text-white">Think Tank</p>
      <p className="mt-1 text-[0.6rem] uppercase tracking-[0.18em] text-white/50">Est. {THINK_TANK_SITE.est}</p>
    </div>
  );
}

export function ThinkTankBuildingPhoto() {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded border border-[#c5a059]/25 bg-[#1a1a1a] sm:aspect-[3/4]">
      <Image
        src={THINK_TANK_IMAGES.buildingExterior}
        alt="Think Tank Cowork building entrance"
        fill
        className="object-cover"
        sizes="(max-width: 640px) 100vw, 280px"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <p className="font-display text-xl uppercase tracking-[0.2em] text-[#f0d9a8] drop-shadow-lg sm:text-2xl">
          Think Tank
        </p>
      </div>
    </div>
  );
}
