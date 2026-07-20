import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionShell } from "@/components/section-shell";

const items = [
  {
    name: "Cauris",
    status: "Origin point",
    statusVariant: "development" as const,
    description:
      "Started as a life-intelligence idea: capture, structure, and clearer personal decisions.",
  },
  {
    name: "B-Cauris",
    status: "Expansion",
    statusVariant: "development" as const,
    description:
      "Expanded the concept into business-side memory, workflow clarity, and operational guidance.",
  },
  {
    name: "Studio products",
    status: "Now active",
    statusVariant: "soon" as const,
    description:
      "From product ideas to client systems, SCS Nova now builds multiple tracks in one ecosystem.",
  },
] as const;

export function BuildStatusSection() {
  return (
    <SectionShell
      id="build-status"
      aria-labelledby="build-status-heading"
      className="border-t border-nova-line/80 bg-nova-soft/40 !py-20 md:!py-28"
    >
      <div className="relative">
        <ScrollReveal>
          <p className="cauris-kicker">Company story · SCS Nova</p>
          <h2
            id="build-status-heading"
            className="mt-5 max-w-3xl text-pretty font-display text-3xl font-semibold tracking-[-0.02em] text-nova-ink sm:mt-6 sm:text-4xl md:text-[2.65rem] md:leading-[1.08]"
          >
            How we started
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-sm font-medium leading-relaxed text-nova-muted sm:text-base">
            SCS Nova began with a core intelligence direction, then expanded into products, demos, and
            business-facing systems.
          </p>
          <p className="mt-6 max-w-3xl text-pretty text-base font-medium leading-relaxed text-nova-slate sm:text-lg">
            This is the progression: origin idea, expansion into work systems, then a full company layer
            that now ships services and productized tools in parallel.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-3 md:gap-6">
          {items.map((item, i) => (
            <ScrollReveal key={item.name} delayMs={i * 90} className="nova-card">
              <div className="flex flex-wrap items-baseline justify-between gap-2 gap-y-1">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-nova-ink sm:text-2xl">
                  {item.name}
                </h3>
                <span
                  className={`shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-[11px] ${
                    item.statusVariant === "development" ? "text-nova-accent-deep" : "text-nova-muted"
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <div className="mt-4 h-px w-full bg-gradient-to-r from-nova-accent/50 via-nova-line to-transparent" />
              <p className="mt-4 text-sm leading-relaxed text-nova-muted sm:text-[15px]">
                {item.description}
              </p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delayMs={280} className="mt-12 border-t border-nova-line pt-10 sm:mt-14 sm:pt-12">
          <p className="text-center text-sm font-medium leading-relaxed text-nova-muted">
            <Link
              href="/demo"
              className="text-nova-slate underline decoration-nova-line underline-offset-4 transition-colors hover:text-nova-accent-deep hover:decoration-nova-accent/40"
            >
              Cauris demo
            </Link>
            <span className="mx-2 text-nova-line" aria-hidden>
              ·
            </span>
            <Link
              href="/rangeos-demo"
              className="text-nova-slate underline decoration-nova-line underline-offset-4 transition-colors hover:text-nova-accent-deep hover:decoration-nova-accent/40"
            >
              RangeOS demo
            </Link>
            <span className="mx-2 text-nova-line" aria-hidden>
              ·
            </span>
            <Link
              href="/#scs-nova"
              className="text-nova-slate underline decoration-nova-line underline-offset-4 transition-colors hover:text-nova-accent-deep hover:decoration-nova-accent/40"
            >
              Contact &amp; requests
            </Link>
          </p>
        </ScrollReveal>
      </div>
    </SectionShell>
  );
}
