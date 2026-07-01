import Image from "next/image";
import Link from "next/link";
import { THINK_TANK_GALLERY, THINK_TANK_SITE } from "@/data/thinkTankSite";
import { ttBtnOutline, ttBtnPrimary, ttSectionLabel } from "./thinkTankUi";

export function ThinkTankGallery() {
  return (
    <section className="border-b border-white/10 bg-[#0a0a0a] py-10 sm:py-14">
      <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
        <p className={ttSectionLabel}>Inside Think Tank</p>
        <h2 className="mt-2 font-display text-3xl uppercase tracking-[0.06em] text-white sm:text-4xl">
          Built for focus. Designed for possibility.
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4 lg:grid-rows-2">
          {THINK_TANK_GALLERY.map((item, index) => (
            <div
              key={item.alt}
              className={`relative overflow-hidden border border-white/10 bg-[#141414] ${
                index === 0 ? "col-span-2 row-span-2 min-h-[220px] lg:min-h-[360px]" : "min-h-[140px] sm:min-h-[170px]"
              }`}
            >
              <Image src={item.image} alt={item.alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/70">
            State-of-the-art offices. Turn-key amenities. Room to grow.
          </p>

          <div id="contact" className="rounded border border-[#2a3f5f] bg-[#0f1a2e] px-6 py-8 text-center sm:px-10">
            <p className="font-display text-xl uppercase tracking-[0.08em] text-white sm:text-2xl">
              Let&apos;s build something great together.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link href={`tel:${THINK_TANK_SITE.phoneTel}`} className={ttBtnPrimary}>
                Schedule a Tour
              </Link>
              <Link href={`mailto:${THINK_TANK_SITE.email}`} className={ttBtnOutline}>
                Contact Us
              </Link>
            </div>
          </div>

          <div className="relative hidden min-h-[180px] overflow-hidden border border-[#c5a059]/20 bg-[#141414] lg:block">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(#c5a059 1px, transparent 1px), linear-gradient(90deg, #c5a059 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
              <p className="font-display text-lg uppercase tracking-[0.14em] text-[#c5a059]">
                Designed for what&apos;s next.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
