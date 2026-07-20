import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionShell } from "@/components/section-shell";

const demos = [
  {
    title: "Cauris demo",
    line: "Guided browser walkthrough of the life-intelligence direction.",
    href: "/demo",
  },
  {
    title: "RangeOS demo",
    line: "Interactive look at the range-facing inventory and booking system.",
    href: "/rangeos-demo",
  },
  {
    title: "Light style demo",
    line: "Alternative brand style example for cleaner business presentation.",
    href: "/light-demo",
  },
] as const;

export function DemosPreviewSection() {
  return (
    <SectionShell
      id="demos-preview"
      aria-labelledby="demos-preview-heading"
      className="nova-section !py-20 md:!py-28"
    >
      <div className="relative">
        <ScrollReveal>
          <p className="cauris-kicker">Demos</p>
          <h2
            id="demos-preview-heading"
            className="mt-5 max-w-4xl text-pretty font-display text-3xl font-semibold tracking-[-0.025em] text-nova-ink sm:text-4xl md:text-[2.5rem] md:leading-[1.08]"
          >
            See how the systems work
          </h2>
          <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-nova-muted sm:text-lg">
            Short guided previews for visitors who want product feel before a deeper conversation.
          </p>
          <Link
            href="/demos"
            className="mt-6 inline-flex w-fit items-center text-sm font-medium text-nova-slate underline decoration-nova-line underline-offset-4 transition-colors hover:text-nova-accent-deep hover:decoration-nova-accent/40"
          >
            View all demos
          </Link>
        </ScrollReveal>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {demos.map((demo, i) => (
            <ScrollReveal key={demo.title} delayMs={80 + i * 70} className="nova-card h-full">
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-nova-ink sm:text-xl">
                {demo.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-nova-muted sm:text-[15px]">
                {demo.line}
              </p>
              <Link
                href={demo.href}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-nova-line bg-nova-soft/60 px-4 text-sm font-medium text-nova-ink transition-colors hover:border-nova-accent/40 hover:text-nova-accent-deep sm:w-fit sm:justify-start sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:underline sm:decoration-nova-line sm:underline-offset-4 sm:hover:decoration-nova-accent/50"
              >
                Open demo
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
