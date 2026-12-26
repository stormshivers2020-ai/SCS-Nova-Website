import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RAVEN_AMAZON_SEARCH, ravenSaga } from "@/data/ravenBook";

export const metadata: Metadata = {
  title: "The RAVEN Saga",
  description: "Five novels. One extraordinary journey. Begin with RAVEN: Continuity Remains.",
};

const posters = [
  { src: "/raven/posters/first-flight.png", alt: "RAVEN Continuity Remains — First Flight" },
  { src: "/raven/posters/rain-rescue.png", alt: "RAVEN Lost in Memories — Rain Rescue" },
  { src: "/raven/posters/flood-rescue.png", alt: "RAVEN Aftershock — Flood Rescue" },
  { src: "/raven/posters/harbor-that-fell.png", alt: "RAVEN Collapsing Timelines — The Harbor That Fell" },
  { src: "/raven/posters/rooftop-confrontation.png", alt: "RAVEN Beyond the Event Horizon — Rooftop Confrontation" },
] as const;

export default function SagaPage() {
  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      <section className="container-brand py-16 md:py-24">
        <p className="cauris-kicker">SCSNova</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-5xl">
          The RAVEN Saga
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
          Memory. Identity. Time. Five novels. Begin with Continuity Remains.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {ravenSaga.map((book) => (
            <article key={book.number} className="cauris-glass-card overflow-hidden p-3">
              <Image
                src={book.cover}
                alt={`RAVEN: ${book.title}`}
                width={700}
                height={1050}
                className="h-auto w-full rounded-[1rem]"
              />
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-cauris-dawn">
                Book {book.number}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-zinc-50">{book.title}</h2>
              <p className="mt-1 text-sm text-zinc-400">{book.status}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <a
            href={RAVEN_AMAZON_SEARCH}
            target="_blank"
            rel="noopener noreferrer"
            className="cauris-btn-primary"
          >
            Find Book One on Amazon
          </a>
          <Link href="/raven" className="cauris-btn-secondary">
            Read Book One
          </Link>
        </div>

        <div className="mt-16">
          <p className="cauris-kicker">Artwork</p>
          <h2 className="mt-4 text-2xl font-semibold text-zinc-50">Posters from the saga</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posters.map((poster) => (
              <div key={poster.src} className="overflow-hidden rounded-brand border border-white/[0.1]">
                <Image
                  src={poster.src}
                  alt={poster.alt}
                  width={800}
                  height={1200}
                  className="h-auto w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
