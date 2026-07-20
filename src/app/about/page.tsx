import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionShell } from "@/components/section-shell";
import { buildBusinessMailto, MAILTO_SUBJECTS } from "@/data/siteContact";

const originPoints = [
  "Cauris began as a response to information overload and fragmented personal memory.",
  "The initial goal was simple: turn daily input into structured context and calmer decisions.",
  "That foundation expanded into B-Cauris, product systems, and practical business tools.",
] as const;

const whyPoints = [
  "Because clarity compounds.",
  "Because better systems reduce noise and improve decisions.",
  "Because businesses and people both need structure that actually holds under pressure.",
] as const;

const horizonPoints = [
  "Cauris: life-intelligence system in active development",
  "B-Cauris: work intelligence and operational memory branch",
  "RangeOS™ and DashboardOS: productized systems for real operations",
  "SCS Nova services: custom builds that apply this same systems discipline",
] as const;

export default function AboutPage() {
  const mailto = buildBusinessMailto({ subject: MAILTO_SUBJECTS.studioProject });

  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      <SectionShell
        id="about-hero"
        aria-labelledby="about-page-heading"
        className="nova-section !py-20 md:!py-32 lg:!py-36"
      >
        <ScrollReveal className="relative">
          <p className="cauris-kicker">About SCS Nova</p>
          <h1
            id="about-page-heading"
            className="mt-5 max-w-5xl text-pretty font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl md:text-[3rem] md:leading-[1.05]"
          >
            Systems for clarity, built with discipline.
          </h1>
          <p className="mt-7 max-w-3xl text-pretty text-base font-medium leading-relaxed text-nova-slate sm:text-lg">
            SCS Nova is a founder-led studio building intelligence systems and productized tools that
            help people and businesses operate with more structure and less noise.
          </p>
        </ScrollReveal>
      </SectionShell>

      <SectionShell
        id="about-what"
        aria-labelledby="about-what-heading"
        className="border-t border-nova-line/80 bg-nova-soft/40 !py-24 md:!py-28"
      >
        <ScrollReveal>
          <h2
            id="about-what-heading"
            className="font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl"
          >
            What SCS Nova is
          </h2>
          <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-nova-muted sm:text-lg">
            At its core, SCS Nova is a systems company. We design and build digital products, operational
            tools, and premium web experiences that translate complexity into clear execution.
          </p>
        </ScrollReveal>
      </SectionShell>

      <SectionShell
        id="about-started"
        aria-labelledby="about-started-heading"
        className="nova-section !py-24 md:!py-30 lg:!py-34"
      >
        <ScrollReveal>
          <h2
            id="about-started-heading"
            className="font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl"
          >
            How it started
          </h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-7">
          {originPoints.map((point, i) => (
            <ScrollReveal key={point} delayMs={70 + i * 70} className="nova-card">
              <p className="text-sm leading-relaxed text-nova-muted sm:text-[15px] sm:leading-relaxed">
                {point}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        id="about-why"
        aria-labelledby="about-why-heading"
        className="border-t border-nova-line/80 bg-nova-soft/40 !py-24 md:!py-28"
      >
        <ScrollReveal>
          <h2
            id="about-why-heading"
            className="font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl"
          >
            Why it exists
          </h2>
          <ul className="mt-8 space-y-4">
            {whyPoints.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-nova-muted sm:text-base">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-nova-accent" aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </SectionShell>

      <SectionShell
        id="about-future"
        aria-labelledby="about-future-heading"
        className="nova-section !py-24 md:!py-30 lg:!py-34"
      >
        <ScrollReveal>
          <h2
            id="about-future-heading"
            className="font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl"
          >
            Where it is headed
          </h2>
          <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-nova-muted sm:text-lg">
            The direction is clear: build a durable ecosystem where intelligence systems, operational
            products, and client services reinforce each other under one studio.
          </p>
          <ul className="mt-8 space-y-3">
            {horizonPoints.map((point) => (
              <li
                key={point}
                className="text-sm leading-relaxed text-nova-muted sm:text-[15px] sm:leading-relaxed"
              >
                {point}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </SectionShell>

      <SectionShell
        id="about-cta"
        aria-labelledby="about-cta-heading"
        className="border-t border-nova-line/80 bg-nova-soft/40 !py-24 md:!py-30 lg:!py-34"
      >
        <ScrollReveal className="nova-card text-center sm:p-10 md:p-12">
          <h2
            id="about-cta-heading"
            className="font-display text-3xl font-semibold tracking-[-0.03em] text-nova-ink sm:text-4xl"
          >
            Build with SCS Nova
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-relaxed text-nova-muted sm:text-lg">
            If our direction aligns with yours, the next step is simple: explore the systems, then start
            a focused conversation.
          </p>
          <div className="mx-auto mt-10 flex w-full max-w-xl flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
            <Link href="/services" className="cauris-btn-primary-card">
              View services
            </Link>
            <Link href="/demos" className="cauris-btn-tertiary-card">
              Explore demos
            </Link>
            <a href={mailto} className="cauris-btn-tertiary-card">
              Start a project
            </a>
          </div>
        </ScrollReveal>
      </SectionShell>
    </div>
  );
}
