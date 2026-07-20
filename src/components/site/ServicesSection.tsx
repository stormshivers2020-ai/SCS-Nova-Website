import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionShell } from "@/components/section-shell";

const services = [
  {
    title: "Websites",
    body: "Modern digital presence built to communicate clearly and convert with confidence.",
  },
  {
    title: "Inventory & booking systems",
    body: "Operational tools that keep product visibility and customer pathways organized.",
  },
  {
    title: "Brand systems",
    body: "Identity, structure, and consistency carried across pages, products, and workflows.",
  },
  {
    title: "Productized systems",
    body: "RangeOS, DashboardOS for consulting operations, and intelligence products scoped for real business use.",
  },
] as const;

export function ServicesSection() {
  return (
    <SectionShell
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-nova-line/80 bg-nova-soft/40 !py-20 md:!py-28"
    >
      <div className="relative">
        <ScrollReveal>
          <p className="cauris-kicker">Services</p>
          <h2
            id="services-heading"
            className="mt-5 max-w-4xl text-pretty font-display text-3xl font-semibold tracking-[-0.02em] text-nova-ink sm:mt-6 sm:text-4xl md:text-[2.65rem] md:leading-[1.08]"
          >
            Services, systems, and pricing —{" "}
            <span className="text-nova-accent-deep">in one focused page.</span>
          </h2>
          <p className="mt-7 max-w-3xl text-pretty text-base font-medium leading-relaxed text-nova-slate sm:text-lg">
            The homepage stays focused on brand and product direction. Full service architecture, pricing,
            and productized offerings now live on a dedicated Services route.
          </p>
          <div className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4">
            <Link
              href="/services"
              className="cauris-btn-primary-card inline-flex w-full min-h-12 items-center justify-center sm:w-auto sm:min-w-[200px]"
            >
              Open full services page
            </Link>
            <Link
              href="/services#request-services"
              className="cauris-btn-tertiary-card inline-flex w-full min-h-12 items-center justify-center sm:w-auto sm:min-w-[200px]"
            >
              Start Your Project
            </Link>
          </div>
          <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-nova-muted">
            Tell us what you&apos;re building — we&apos;ll reply with a clear next step.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delayMs={90 + i * 70} className="nova-card">
              <div className="h-px w-12 bg-gradient-to-r from-nova-accent to-transparent" />
              <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-nova-ink sm:text-xl">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-nova-muted sm:text-[15px]">
                {s.body}
              </p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delayMs={260} className="mt-12 md:mt-14">
          <p className="max-w-2xl text-pretty text-base font-medium leading-relaxed text-nova-muted sm:text-lg">
            Full details, investments, and product offers live on{" "}
            <Link
              href="/services"
              className="text-nova-accent-deep underline decoration-nova-accent/30 underline-offset-[5px] transition-colors hover:text-nova-ink hover:decoration-nova-accent/55"
            >
              /services
            </Link>
            , while this homepage stays focused on company and product direction.
          </p>
        </ScrollReveal>
      </div>
    </SectionShell>
  );
}
