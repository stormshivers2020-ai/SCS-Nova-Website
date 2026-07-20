import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionShell } from "@/components/section-shell";
import { buildBusinessMailto } from "@/data/siteContact";

const capabilities = [
  "Capture operational context across tasks, files, and messages",
  "Build workflow memory so teams stop re-explaining work",
  "Surface next actions with less manual tracking",
  "Create clearer execution rhythm across business operations",
] as const;

const idealFor = [
  "Teams running recurring client or internal workflows",
  "Operators who need better continuity across busy work days",
  "Businesses building process discipline without heavy overhead",
] as const;

export default function BCaurisPage() {
  const mailto = buildBusinessMailto({ subject: "B-Cauris — Question for the team" });

  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      <SectionShell
        id="b-cauris-hero"
        aria-labelledby="b-cauris-page-heading"
        className="nova-section !py-20 md:!py-32 lg:!py-36"
      >
        <ScrollReveal className="relative">
          <p className="cauris-kicker">B-Cauris</p>
          <h1
            id="b-cauris-page-heading"
            className="mt-5 max-w-5xl text-pretty font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl md:text-[3rem] md:leading-[1.05]"
          >
            Operational intelligence for the way you work.
          </h1>
          <p className="mt-7 max-w-3xl text-pretty text-base font-medium leading-relaxed text-nova-slate sm:text-lg">
            The business-side branch of Cauris: workflow memory, execution clarity, and structured
            operational context.
          </p>
          <div className="mt-10 flex w-full max-w-lg flex-col gap-3.5 sm:flex-row sm:gap-4">
            <Link href="/demos" className="cauris-btn-primary-card">
              Explore demos hub
            </Link>
            <a href={mailto} className="cauris-btn-tertiary-card">
              Request updates
            </a>
          </div>
        </ScrollReveal>
      </SectionShell>

      <SectionShell className="border-t border-nova-line/80 bg-nova-soft/40 !py-24 md:!py-28">
        <ScrollReveal>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl">
            What B-Cauris is
          </h2>
          <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-nova-muted sm:text-lg">
            B-Cauris is an operational intelligence and workflow memory system designed to help teams
            keep context, reduce friction, and execute with clarity.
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
            Work quality depends on context continuity. B-Cauris is designed to keep operational memory
            intact so execution stays accurate and scalable.
          </p>
          <div className="mx-auto mt-10 flex w-full max-w-lg flex-col gap-3.5 sm:flex-row sm:justify-center sm:gap-4">
            <Link href="/demos" className="cauris-btn-primary-card">
              Go to demos hub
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
