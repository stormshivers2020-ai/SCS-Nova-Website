import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionShell } from "@/components/section-shell";

const systems = [
  {
    name: "Cauris",
    line: "Life-intelligence system for memory, structure, and personal clarity.",
    href: "/demo",
    cta: "Explore Cauris demo",
  },
  {
    name: "B-Cauris",
    line: "Business/work intelligence branch focused on operational memory and execution.",
    href: "/b-cauris",
    cta: "Explore B-Cauris",
  },
  {
    name: "RangeOS™",
    line: "Productized range platform for website, inventory, booking, and growth flow.",
    href: "/rangeos",
    cta: "Explore RangeOS",
  },
  {
    name: "DashboardOS",
    line: "Consulting operations system for employee time, billable work, clients, payroll hours, and billing.",
    href: "/dashboardos",
    cta: "Explore DashboardOS",
  },
] as const;

export function ProductsOverviewSection() {
  return (
    <SectionShell
      id="products-overview"
      aria-labelledby="products-overview-heading"
      className="border-t border-nova-line/80 bg-nova-soft/40 !py-20 md:!py-28"
    >
      <div className="relative">
        <ScrollReveal>
          <p className="cauris-kicker">Products &amp; systems</p>
          <h2
            id="products-overview-heading"
            className="mt-5 max-w-4xl text-pretty font-display text-3xl font-semibold tracking-[-0.025em] text-nova-ink sm:text-4xl md:text-[2.5rem] md:leading-[1.08]"
          >
            One company. Multiple systems.
          </h2>
          <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-nova-muted sm:text-lg">
            SCS Nova builds and evolves product systems in parallel. The homepage stays concise; each
            system has its own deeper path.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {systems.map((system, i) => (
            <ScrollReveal key={system.name} delayMs={70 + i * 70} className="nova-card h-full">
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-nova-ink sm:text-xl">
                {system.name}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-nova-muted sm:text-[15px]">
                {system.line}
              </p>
              <Link
                href={system.href}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-nova-line bg-nova-soft/60 px-4 text-sm font-medium text-nova-ink transition-colors hover:border-nova-accent/40 hover:text-nova-accent-deep sm:w-fit sm:justify-start sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:underline sm:decoration-nova-line sm:underline-offset-4 sm:hover:decoration-nova-accent/50"
              >
                {system.cta}
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
