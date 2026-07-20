import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionShell } from "@/components/section-shell";
import { buildBusinessMailto, MAILTO_SUBJECTS } from "@/data/siteContact";

const capabilities = [
  "Show live inventory clearly for customers",
  "Support booking flow and inquiry routing",
  "Present programs and certifications with less friction",
  "Unify website, operations, and customer actions in one system",
] as const;

const idealFor = [
  "Gun range owners modernizing customer experience",
  "Teams who need inventory + booking in one place",
  "Operations that want a stronger digital front door",
] as const;

const pricingPreview = [
  "Managed System — $1,400 + $300/mo",
  "Full Ownership — $3,250",
] as const;

export default function RangeOSPage() {
  const mailto = buildBusinessMailto({ subject: MAILTO_SUBJECTS.rangeOS });

  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      <SectionShell
        id="rangeos-hero"
        aria-labelledby="rangeos-page-heading"
        className="nova-section !py-20 md:!py-32 lg:!py-36"
      >
        <ScrollReveal className="relative">
          <p className="cauris-kicker">RangeOS™</p>
          <h1
            id="rangeos-page-heading"
            className="mt-5 max-w-5xl text-pretty font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl md:text-[3rem] md:leading-[1.05]"
          >
            A range system built for real customer flow.
          </h1>
          <p className="mt-7 max-w-3xl text-pretty text-base font-medium leading-relaxed text-nova-slate sm:text-lg">
            RangeOS combines website, inventory, booking, and program visibility into one productized
            system for gun ranges.
          </p>
          <div className="mt-10 flex w-full max-w-lg flex-col gap-3.5 sm:flex-row sm:gap-4">
            <Link href="/rangeos-demo" className="cauris-btn-primary-card">
              Open RangeOS demo
            </Link>
            <a href={mailto} className="cauris-btn-tertiary-card">
              Email range inquiry
            </a>
          </div>
        </ScrollReveal>
      </SectionShell>

      <SectionShell className="border-t border-nova-line/80 bg-nova-soft/40 !py-24 md:!py-28">
        <ScrollReveal>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl">
            What RangeOS is
          </h2>
          <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-nova-muted sm:text-lg">
            RangeOS is a productized range platform built by SCS Nova to help ranges attract customers,
            present inventory clearly, and convert traffic into action.
          </p>
        </ScrollReveal>
      </SectionShell>

      <SectionShell className="nova-section !py-24 md:!py-30 lg:!py-34">
        <ScrollReveal>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl">
            What it does
          </h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {capabilities.map((item, i) => (
            <ScrollReveal key={item} delayMs={70 + i * 60} className="nova-card">
              <p className="text-sm font-medium leading-relaxed text-nova-slate sm:text-[15px] sm:leading-relaxed">
                {item}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell className="border-t border-nova-line/80 bg-nova-soft/40 !py-24 md:!py-28">
        <ScrollReveal>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl">
            Who it is for
          </h2>
          <ul className="mt-8 space-y-4">
            {idealFor.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-nova-muted sm:text-base">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-nova-accent" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </SectionShell>

      <SectionShell className="nova-section !py-24 md:!py-30 lg:!py-34">
        <ScrollReveal className="nova-card text-center sm:p-10 md:p-12">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl">
            Why it matters
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-relaxed text-nova-muted sm:text-lg">
            Most ranges are forced to split customer experience across disconnected tools. RangeOS keeps
            the core customer path unified and easier to manage.
          </p>
          <div className="mt-8 space-y-2">
            {pricingPreview.map((line) => (
              <p
                key={line}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-nova-muted sm:text-xs"
              >
                {line}
              </p>
            ))}
          </div>
          <div className="mx-auto mt-10 flex w-full max-w-lg flex-col gap-3.5 sm:flex-row sm:justify-center sm:gap-4">
            <Link href="/rangeos-demo" className="cauris-btn-primary-card">
              View demo
            </Link>
            <a href={mailto} className="cauris-btn-tertiary-card">
              Contact SCS Nova
            </a>
          </div>
        </ScrollReveal>
      </SectionShell>
    </div>
  );
}
