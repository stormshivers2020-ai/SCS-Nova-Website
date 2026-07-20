import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] flex-col overflow-hidden"
      aria-labelledby="scs-nova-heading"
    >
      {/* Full-bleed brand visual plane */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <Image
          src="/Cauris-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.22] sm:opacity-[0.26]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-nova-paper/88 via-nova-paper/78 to-nova-paper" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_70%_35%,rgba(184,149,42,0.08),transparent_58%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-nova-paper to-transparent" />
      </div>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-center px-4 pb-24 pt-20 sm:px-10 sm:pb-28 sm:pt-24 md:pt-28">
        <div className="mx-auto w-full max-w-3xl">
          <p className="hero-reveal font-display text-[clamp(2.75rem,8vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-nova-ink [animation-delay:0.06s]">
            SCS Nova
          </p>

          <div
            className="hero-reveal mt-6 h-px w-14 bg-gradient-to-r from-nova-accent to-transparent sm:mt-7 [animation-delay:0.14s]"
            aria-hidden
          />

          <h1
            id="scs-nova-heading"
            className="hero-reveal mt-7 max-w-[18ch] text-balance font-display text-[clamp(1.65rem,4.2vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-nova-slate sm:mt-8 [animation-delay:0.22s]"
          >
            Systems built for clarity and growth.
          </h1>

          <p className="hero-reveal mt-5 max-w-xl text-pretty text-base leading-relaxed text-nova-muted sm:mt-6 sm:text-lg [animation-delay:0.3s]">
            A Maryland studio designing websites, brand systems, and operational tools that help
            businesses run with structure — not noise.
          </p>

          <div className="hero-reveal mt-10 flex w-full max-w-md flex-col gap-3 sm:mt-11 sm:flex-row sm:gap-4 [animation-delay:0.4s]">
            <Link href="/services#request-services" className="cauris-btn-primary sm:min-w-[180px]">
              Start Your Project
            </Link>
            <Link href="/services" className="cauris-btn-secondary sm:min-w-[160px]">
              View Services
            </Link>
          </div>
        </div>
      </div>

      <p className="pointer-events-none absolute bottom-[max(1.25rem,calc(0.5rem+env(safe-area-inset-bottom,0px)))] left-0 right-0 z-10 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-nova-muted sm:bottom-8 sm:text-[11px]">
        © {new Date().getFullYear()} SCS Nova
      </p>
    </section>
  );
}
