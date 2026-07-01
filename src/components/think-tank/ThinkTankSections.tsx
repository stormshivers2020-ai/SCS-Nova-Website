import Image from "next/image";
import Link from "next/link";
import { THINK_TANK_IMAGES, THINK_TANK_MARQUEE_WORDS, THINK_TANK_SITE, THINK_TANK_WORKSPACES } from "@/data/thinkTankSite";
import { ttSectionLabel } from "./thinkTankUi";

export function ThinkTankWorkspaceSolutions() {
  return (
    <section id="membership" className="border-b border-white/10 bg-[#0a0a0a] py-10 sm:py-14">
      <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
        <p className={ttSectionLabel}>Workspace Solutions</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,220px)] lg:gap-4">
          <aside className="hidden flex-col items-center justify-center gap-3 border border-[#c5a059]/20 bg-[#111] px-3 py-8 lg:flex">
            {THINK_TANK_MARQUEE_WORDS.map((word) => (
              <span
                key={word}
                className="font-display text-sm uppercase tracking-[0.28em] text-[#c5a059]/90 [writing-mode:vertical-rl] rotate-180"
              >
                {word}
              </span>
            ))}
          </aside>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {THINK_TANK_WORKSPACES.map((space) => (
              <article
                key={space.title}
                className="group relative min-h-[280px] overflow-hidden border border-white/10 bg-[#141414] sm:min-h-[340px]"
              >
                <Image
                  src={space.image}
                  alt=""
                  fill
                  className="object-cover opacity-55 transition duration-500 group-hover:scale-105 group-hover:opacity-70"
                  sizes="(max-width: 640px) 100vw, 240px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-white">{space.title}</h3>
                  <p className="mt-1 text-xs text-[#c5a059]">{space.tagline}</p>
                </div>
              </article>
            ))}
          </div>

          <aside className="relative hidden min-h-[340px] overflow-hidden border border-[#c5a059]/20 lg:block">
            <Image
              src={THINK_TANK_IMAGES.loungeVertical}
              alt="Think Tank lounge area"
              fill
              className="object-cover"
              sizes="220px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
            <p className="absolute bottom-4 left-0 right-0 text-center font-display text-lg uppercase tracking-[0.2em] text-[#f0d9a8]">
              Think Tank
            </p>
          </aside>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 lg:hidden">
          {THINK_TANK_MARQUEE_WORDS.map((word) => (
            <span
              key={word}
              className="rounded border border-[#c5a059]/25 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#c5a059]"
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ThinkTankLocationSection() {
  return (
    <section id="about" className="border-b border-white/10 bg-[#111] py-10 sm:py-14">
      <div className="mx-auto grid max-w-[90rem] gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:gap-6 lg:px-8">
        <div>
          <h2 className="tt-bel-air-fill font-display text-[clamp(3rem,14vw,5.5rem)] leading-[0.9] tracking-[0.04em] text-transparent">
            BEL AIR
          </h2>
          <p className="mt-3 text-sm font-bold uppercase tracking-[0.14em] text-[#c5a059]">
            The advantage is here.
          </p>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/65">
            <p>
              <strong className="text-white/90">Business community.</strong> Connect with Harford County
              entrepreneurs, contractors, and growing teams.
            </p>
            <p>
              <strong className="text-white/90">Local charm.</strong> Bel Air&apos;s walkable downtown,
              dining, and community events are minutes away.
            </p>
            <p>
              <strong className="text-white/90">Strategic location.</strong> Quick access to I-95,
              Aberdeen Proving Ground, and the greater Baltimore region.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center border border-white/10 bg-[#0a0a0a] p-6">
          <div className="relative h-48 w-full max-w-sm overflow-hidden rounded border border-[#c5a059]/20 bg-[#1a1a1a] sm:h-56">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,#2a2418_0%,#0a0a0a_70%)]" />
            <div className="absolute left-[38%] top-[42%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c5a059] shadow-[0_0_20px_#c5a059]" />
            <p className="absolute bottom-3 left-3 text-[0.6rem] uppercase tracking-[0.14em] text-white/50">
              Downtown Bel Air
            </p>
            <p className="absolute right-3 top-3 text-[0.6rem] uppercase tracking-[0.14em] text-white/50">
              I-95
            </p>
            <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-6 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[#c5a059]">
              Think Tank
            </p>
          </div>
          <Link
            href={THINK_TANK_SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center rounded-sm border border-[#c5a059] bg-transparent px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#c5a059] transition-colors hover:bg-[#c5a059]/10"
          >
            View Location &amp; Directions
          </Link>
        </div>

        <div id="events" className="flex flex-col justify-center">
          <p className={ttSectionLabel}>Community</p>
          <h3 className="mt-2 font-display text-2xl uppercase tracking-[0.06em] text-white sm:text-3xl">
            More than a workspace. A community.
          </h3>
          <div className="relative mt-5 aspect-[16/10] overflow-hidden border border-white/10">
            <Image
              src={THINK_TANK_IMAGES.community}
              alt="Members collaborating at Think Tank Cowork"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 400px"
            />
          </div>
          <Link
            href="#events"
            className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#c5a059] underline-offset-4 hover:underline"
          >
            See upcoming events
          </Link>
        </div>
      </div>
    </section>
  );
}
