import type { Metadata } from "next";
import Image from "next/image";
import { RAVEN_AMAZON_SEARCH, ravenActs, ravenBookOne } from "@/data/ravenBook";

export const metadata: Metadata = {
  title: `${ravenBookOne.title}: ${ravenBookOne.subtitle}`,
  description: ravenBookOne.blurb[0],
};

export default function RavenBookPage() {
  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      <section className="container-brand py-16 md:py-24">
        <p className="cauris-kicker">Book One</p>
        <h1 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-5xl">
          {ravenBookOne.title}: {ravenBookOne.subtitle}
        </h1>
        <p className="mt-4 text-lg text-zinc-200">{ravenBookOne.author}</p>
        <p className="mt-2 text-sm uppercase tracking-[0.18em] text-cauris-dawn">{ravenBookOne.imprint}</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
          <div className="cauris-glass-card overflow-hidden p-2">
            <Image
              src={ravenBookOne.coverSrc}
              alt={`${ravenBookOne.title}: ${ravenBookOne.subtitle} cover`}
              width={900}
              height={1350}
              className="h-auto w-full rounded-[1rem]"
              priority
            />
          </div>
          <div>
            <p className="text-xl font-medium text-zinc-100">{ravenBookOne.tagline}</p>
            <div className="mt-6 space-y-4 text-pretty text-base leading-relaxed text-zinc-300">
              {ravenBookOne.blurb.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 text-sm italic text-zinc-300">“{ravenBookOne.quote}”</p>
            <a
              href={RAVEN_AMAZON_SEARCH}
              target="_blank"
              rel="noopener noreferrer"
              className="cauris-btn-primary mt-8 inline-flex"
            >
              Find Book One on Amazon
            </a>
          </div>
        </div>

        <div className="mt-16">
          <p className="cauris-kicker">Contents</p>
          <h2 className="mt-4 text-2xl font-semibold text-zinc-50">Twenty-four chapters</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {ravenActs.map((act) => (
              <section key={act.id} className="cauris-glass-card p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cauris-dawn">{act.act}</p>
                <h3 className="mt-2 text-lg font-semibold text-zinc-50">{act.title}</h3>
                <ol className="mt-4 space-y-2 text-sm text-zinc-300">
                  {act.chapters.map((chapter) => (
                    <li key={chapter}>{chapter}</li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>

        <div className="mt-16 cauris-glass-card overflow-hidden p-2">
          <Image
            src={ravenBookOne.wrapSrc}
            alt="RAVEN: Continuity Remains paperback wrap preview"
            width={1600}
            height={1000}
            className="h-auto w-full rounded-[1rem]"
          />
        </div>
      </section>
    </div>
  );
}
