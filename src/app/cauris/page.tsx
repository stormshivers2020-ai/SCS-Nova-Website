import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionShell } from "@/components/section-shell";
import { buildBusinessMailto, MAILTO_SUBJECTS } from "@/data/siteContact";

const capabilities = [
  "Turn everyday input into structured memory",
  "Connect ideas, people, and moments into patterns",
  "Surface calmer next steps from your own history",
  "Preserve context so decisions improve over time",
] as const;

const idealFor = [
  "Founders and operators with dense daily context",
  "Creators managing multiple active threads",
  "People who need better memory and decision clarity",
] as const;

export default function CaurisPage() {
  const mailto = buildBusinessMailto({ subject: MAILTO_SUBJECTS.cauris });

  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      <SectionShell
        id="cauris-hero"
        aria-labelledby="cauris-page-heading"
        className="nova-section !py-20 md:!py-32 lg:!py-36"
      >
        <ScrollReveal className="relative">
          <p className="cauris-kicker">Cauris</p>
          <h1
            id="cauris-page-heading"
            className="mt-5 max-w-5xl text-pretty font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl md:text-[3rem] md:leading-[1.05]"
          >
            Intelligence for your life.
          </h1>
          <p className="mt-7 max-w-3xl text-pretty text-base font-medium leading-relaxed text-nova-slate sm:text-lg">
            A life-intelligence system that turns everyday input into memory, structure, and insight.
          </p>
          <div className="mt-10 flex w-full max-w-lg flex-col gap-3.5 sm:flex-row sm:gap-4">
            <Link href="/demo" className="cauris-btn-primary-card">
              Open demo
            </Link>
            <a href={mailto} className="cauris-btn-tertiary-card">
              Ask about Cauris
            </a>
          </div>
        </ScrollReveal>
      </SectionShell>

      <SectionShell className="border-t border-nova-line/80 bg-nova-soft/40 !py-24 md:!py-28">
        <ScrollReveal>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl">
            What Cauris is
          </h2>
          <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-nova-muted sm:text-lg">
            Cauris is not another notes app. It is a memory-first intelligence system designed to help
            you capture life context, structure it, and make better decisions with less noise.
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
            When context is structured, decisions become calmer, clearer, and faster. Cauris exists to
            reduce repeat thinking and increase meaningful progress.
          </p>
          <div className="mx-auto mt-10 flex w-full max-w-lg flex-col gap-3.5 sm:flex-row sm:justify-center sm:gap-4">
            <Link href="/demo" className="cauris-btn-primary-card">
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
