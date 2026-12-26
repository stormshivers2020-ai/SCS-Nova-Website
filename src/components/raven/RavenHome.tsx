import Image from "next/image";
import Link from "next/link";
import {
  RAVEN_AMAZON_SEARCH,
  ravenActs,
  ravenBookOne,
  ravenSaga,
  ravenSequence,
} from "@/data/ravenBook";
import { SCS_NOVA_BUSINESS_EMAIL, buildBusinessMailto } from "@/data/siteContact";

const mailtoBook = buildBusinessMailto({
  subject: "SCS Nova — RAVEN: Continuity Remains",
});

export function RavenHome() {
  return (
    <div className="relative overflow-x-hidden">
      <section className="relative isolate min-h-[100dvh] overflow-hidden">
        <Image
          src="/raven/art/wings-above-city.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/70 to-black" />
        <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-7 md:justify-center md:pb-24 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
            <div className="mx-auto w-full max-w-[320px] lg:mx-0 lg:max-w-none">
              <div className="cauris-glass-card overflow-hidden p-2 sm:p-3">
                <Image
                  src={ravenBookOne.coverSrc}
                  alt={`${ravenBookOne.title}: ${ravenBookOne.subtitle} — Book One cover`}
                  width={900}
                  height={1350}
                  priority
                  className="h-auto w-full rounded-[1rem] object-cover"
                />
              </div>
            </div>

            <div className="text-center lg:text-left">
              <p className="cauris-kicker">SCSNova Studio Productions</p>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.28em] text-cauris-dawn/90">
                Book One · Available now
              </p>
              <h1 className="mt-4 text-balance text-[clamp(2.8rem,8vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-zinc-50">
                <span className="text-gradient-gold">RAVEN</span>
              </h1>
              <p className="mt-3 text-xl font-medium tracking-[0.18em] text-zinc-200 sm:text-2xl">
                CONTINUITY REMAINS
              </p>
              <p className="mt-5 text-sm font-medium uppercase tracking-[0.22em] text-zinc-300">
                {ravenBookOne.author}
              </p>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-zinc-200 lg:mx-0 sm:text-lg">
                {ravenBookOne.tagline}
              </p>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-sm italic leading-relaxed text-zinc-300 lg:mx-0 sm:text-base">
                “{ravenBookOne.quote}”
              </p>
              <div className="mt-9 flex w-full max-w-xl flex-col gap-3 sm:mx-auto sm:flex-row sm:flex-wrap lg:mx-0">
                <a
                  href={RAVEN_AMAZON_SEARCH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cauris-btn-primary sm:min-w-[220px]"
                >
                  Find Book One on Amazon
                </a>
                <Link href="/raven" className="cauris-btn-secondary sm:min-w-[180px]">
                  Read the story
                </Link>
                <Link href="/saga" className="cauris-btn-tertiary sm:min-w-[160px]">
                  The RAVEN saga
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] bg-black/45 py-20 md:py-28">
        <div className="container-brand">
          <p className="cauris-kicker">The novel</p>
          <h2 className="mt-5 max-w-3xl text-balance text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
            {ravenBookOne.campaignLine}
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
            <div className="space-y-5 text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
              {ravenBookOne.blurb.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="cauris-glass-card overflow-hidden p-2">
              <Image
                src="/raven/campaign/who-remains.png"
                alt="When memory fades, who remains? RAVEN campaign art"
                width={900}
                height={1200}
                className="h-auto w-full rounded-[1rem] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-20 md:py-28">
        <div className="container-brand">
          <p className="cauris-kicker">Book One</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
            Four acts. One continuity.
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300">
            From a boy trying to keep a day from disappearing, to a man who becomes Raven — and learns
            that protection is not the same as control.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ravenActs.map((act) => (
              <article
                key={act.id}
                className="cauris-glass-card overflow-hidden"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={act.image}
                    alt={act.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cauris-dawn">
                      {act.act}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-zinc-50">{act.title}</h3>
                  </div>
                </div>
                <ol className="space-y-2 px-5 py-5 text-sm leading-relaxed text-zinc-300">
                  {act.chapters.map((chapter, index) => (
                    <li key={chapter} className="flex gap-3">
                      <span className="w-6 shrink-0 font-mono text-[11px] text-zinc-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{chapter}</span>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] bg-black/40 py-20 md:py-28">
        <div className="container-brand">
          <p className="cauris-kicker">Still me</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
            The man comes before the hero.
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {ravenSequence.map((frame) => (
              <figure key={frame.src} className="overflow-hidden rounded-brand border border-white/[0.1]">
                <Image
                  src={frame.src}
                  alt={frame.label}
                  width={600}
                  height={900}
                  className="aspect-[2/3] h-auto w-full object-cover"
                />
                <figcaption className="bg-black/70 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300">
                  {frame.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-20 md:py-28">
        <div className="container-brand">
          <p className="cauris-kicker">The RAVEN saga</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
            Five novels. One extraordinary journey.
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300">
            Memory. Identity. Time. Begin with Continuity Remains.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
            {ravenSaga.map((book) => (
              <article key={book.number} className="text-center">
                <div className="cauris-glass-card overflow-hidden p-1.5">
                  <Image
                    src={book.cover}
                    alt={`RAVEN: ${book.title} — Book ${book.number}`}
                    width={500}
                    height={750}
                    className="h-auto w-full rounded-[0.9rem] object-cover"
                  />
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cauris-dawn">
                  Book {String(book.number).padStart(2, "0")}
                </p>
                <h3 className="mt-1 text-sm font-semibold text-zinc-100">{book.title}</h3>
                <p className="mt-1 text-xs text-zinc-400">{book.status}</p>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/saga" className="cauris-btn-secondary inline-flex">
              Explore the saga
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] bg-black/45 py-20 md:py-28">
        <div className="container-brand grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="cauris-glass-card overflow-hidden p-2">
            <Image
              src="/raven/posters/the-fusion.png"
              alt="RAVEN: The Fusion — Book One poster"
              width={900}
              height={1350}
              className="h-auto w-full rounded-[1rem] object-cover"
            />
          </div>
          <div>
            <p className="cauris-kicker">Origin</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
              Cauris is the intelligence inside the story.
            </h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
              In the novel, Storm builds Cauris to preserve the truth of a life. The studio behind
              this site is still building that idea in the real world — memory, structure, and calmer
              next steps — while RAVEN tells the human cost of extraordinary power.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/demo" className="cauris-btn-secondary">
                Open the Cauris demo
              </Link>
              <Link href="/studio" className="cauris-btn-tertiary">
                SCS Nova studio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-20 md:py-28">
        <div className="container-brand text-center">
          <p className="cauris-kicker">Author</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
            {ravenBookOne.author}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
            Storm Caurice Shivers is the creator of SCSNova and the RAVEN universe. Continuity Remains
            is autobiographically inspired speculative fiction about memory, fatherhood, identity, and
            the cost of becoming a protector.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={RAVEN_AMAZON_SEARCH}
              target="_blank"
              rel="noopener noreferrer"
              className="cauris-btn-primary"
            >
              Find Book One on Amazon
            </a>
            <a href={mailtoBook} className="cauris-btn-tertiary">
              Email SCS Nova
            </a>
          </div>
          <p className="mt-8 text-sm text-zinc-400">{SCS_NOVA_BUSINESS_EMAIL}</p>
        </div>
      </section>
    </div>
  );
}
