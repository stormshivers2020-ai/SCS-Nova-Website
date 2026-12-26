import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Studio",
  description: "SCSNova studio behind RAVEN: Continuity Remains and the Cauris intelligence work.",
};

export default function StudioPage() {
  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      <section className="container-brand py-16 md:py-24">
        <p className="cauris-kicker">SCSNova</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-5xl">
          Studio
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
          SCS Nova is the studio behind RAVEN and the Cauris intelligence work. Continuity Remains is
          the public Book One. Product systems remain in active development.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/raven" className="cauris-btn-primary">
            Read Book One
          </Link>
          <Link href="/demo" className="cauris-btn-secondary">
            Open the Cauris demo
          </Link>
          <Link href="/services" className="cauris-btn-tertiary">
            Studio services
          </Link>
        </div>
      </section>
    </div>
  );
}
