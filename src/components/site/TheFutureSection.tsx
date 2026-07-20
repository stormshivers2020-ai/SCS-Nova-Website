import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionShell } from "@/components/section-shell";
import { SectionHeader } from "./SectionHeader";

const features = [
  "A calmer life operating layer",
  "Memory-first intelligence",
  "Systems that deepen as you use them",
  "Human timelines, structured with care",
] as const;

export function TheFutureSection() {
  return (
    <SectionShell
      id="future"
      aria-labelledby="future-heading"
      className="nova-section"
    >
      <div className="relative">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Horizon · Cauris roadmap"
            headingId="future-heading"
            title={
              <>
                What We&apos;re <span className="text-nova-accent-deep">Building</span>
              </>
            }
          />
        </ScrollReveal>

        <ScrollReveal delayMs={80} className="mt-12 sm:mt-14">
          <ul className="space-y-0 divide-y divide-nova-line border-y border-nova-line">
            {features.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 py-5 text-[15px] font-medium leading-snug text-nova-slate sm:py-6 sm:text-lg"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-nova-accent" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delayMs={180} className="mt-12 max-w-2xl sm:mt-14">
          <p className="text-pretty text-base leading-relaxed text-nova-muted sm:text-lg">
            The roadmap is long; the commitment is to ship carefully — premium, human-centered, and
            built to last.
          </p>
        </ScrollReveal>
      </div>
    </SectionShell>
  );
}
