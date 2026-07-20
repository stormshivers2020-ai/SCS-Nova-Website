import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionShell } from "@/components/section-shell";
import { SectionHeader } from "./SectionHeader";

const pillars = [
  {
    title: "Websites",
    body: "Modern digital presence built to convert and present your business clearly.",
  },
  {
    title: "Inventory Systems",
    body: "Structured inventory experiences that help customers see what you actually offer.",
  },
  {
    title: "Booking Systems",
    body: "Clear customer pathways for appointments, sessions, and inquiry flow.",
  },
  {
    title: "Business Growth Tools",
    body: "Digital systems designed to support visibility, efficiency, and customer action.",
  },
] as const;

export function WhatWeDoSection() {
  return (
    <SectionShell
      id="what-we-do"
      aria-labelledby="what-we-do-heading"
      className="nova-section !py-20 md:!py-28 lg:!py-32"
    >
      <div className="relative">
        <ScrollReveal>
          <SectionHeader
            eyebrow="What We Do"
            headingId="what-we-do-heading"
            title="Systems built for real business growth."
          />
          <p className="mt-8 max-w-3xl text-pretty text-base font-medium leading-relaxed text-nova-slate sm:mt-9 sm:text-lg">
            We build systems that help businesses:
          </p>
          <ul className="mt-5 max-w-3xl list-none space-y-2.5 text-pretty text-base leading-relaxed text-nova-muted sm:text-lg">
            {[
              "Track work across teams, clients, and tools",
              "Manage clients and delivery with clear structure",
              "Monitor operations and workload in one place",
              "Understand performance with honest operational signals",
              "Stay organized at scale as the business grows",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-nova-accent" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:mt-16">
          {pillars.map((pillar, i) => (
            <ScrollReveal key={pillar.title} delayMs={60 + i * 70} className="nova-card">
              <div className="h-px w-10 bg-gradient-to-r from-nova-accent to-transparent" aria-hidden />
              <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-nova-ink sm:text-xl">
                {pillar.title}
              </h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-nova-muted sm:text-[15px]">
                {pillar.body}
              </p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal
          delayMs={380}
          className="mt-12 flex flex-col gap-3 sm:mt-14 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
        >
          <Link href="/services#request-services" className="cauris-btn-primary w-full sm:w-auto sm:min-w-[200px]">
            Start Your Project
          </Link>
          <Link href="/services" className="cauris-btn-secondary w-full sm:w-auto sm:min-w-[180px]">
            Services &amp; investment
          </Link>
        </ScrollReveal>
      </div>
    </SectionShell>
  );
}
