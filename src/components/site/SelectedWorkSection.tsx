import Image from "next/image";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionShell } from "@/components/section-shell";
import { publicImagePath } from "@/lib/publicImagePath";

type WorkItem =
  | {
      title: string;
      category: string;
      description: string;
      kind: "single";
      file: string;
      alt: string;
    }
  | {
      title: string;
      category: string;
      description: string;
      kind: "dual-apparel";
      files: readonly { file: string; alt: string }[];
    }
  | {
      title: string;
      category: string;
      description: string;
      kind: "text";
    };

/** Exact filenames from `public/` — do not guess. */
const WORK_ITEMS: WorkItem[] = [
  {
    kind: "single",
    file: "logo.png",
    alt: "SCS Nova mark — live site identity",
    category: "Website Design",
    title: "SCS Nova Website",
    description: "Flagship site for the SCS Nova studio — clear, professional, and product-forward.",
  },
  {
    kind: "single",
    file: "Cauris-hero.png",
    alt: "Cauris brand and hero visual direction",
    category: "Brand Identity",
    title: "Cauris Brand Direction",
    description: "Identity and hero language for Cauris — memory-first, calm, premium.",
  },
  {
    kind: "single",
    file: "B-Cauris Hero.png",
    alt: "B-Cauris visual identity preview",
    category: "Visual Direction",
    title: "B-Cauris Visual Identity",
    description: "Operational-side visual system — in development, shown as direction only.",
  },
  {
    kind: "dual-apparel",
    category: "Apparel Concepts",
    title: "Apparel Preview",
    description: "Early concepts for SCS Nova apparel — extending the studio brand.",
    files: [
      { file: "Apparel copy.png", alt: "SCS Nova apparel preview one" },
      { file: "Apparel 2 copy.png", alt: "SCS Nova apparel preview two" },
    ],
  },
  {
    kind: "text",
    category: "System Builds",
    title: "Homepage System Build",
    description:
      "This homepage: clear storytelling, build transparency, and restrained motion — built as a system, not a template.",
  },
];

export function SelectedWorkSection() {
  return (
    <SectionShell
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="nova-section !py-20 md:!py-28 lg:!py-32"
    >
      <div className="relative">
        <ScrollReveal>
          <p className="cauris-kicker">Selected Work</p>
          <h2
            id="selected-work-heading"
            className="mt-5 max-w-4xl text-pretty font-display text-3xl font-semibold tracking-[-0.02em] text-nova-ink sm:mt-6 sm:text-4xl md:text-[2.65rem] md:leading-[1.08]"
          >
            Product, web, and brand — in parallel
          </h2>
          <p className="mt-7 max-w-3xl text-pretty text-base font-medium leading-relaxed text-nova-slate sm:text-lg">
            Shipped web work, in-development product identity, and early apparel concepts — not a full
            portfolio, but real output from the studio.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {WORK_ITEMS.map((item, i) => (
            <ScrollReveal
              key={item.title}
              delayMs={i * 70}
              className={`nova-card overflow-hidden !p-0 ${
                item.kind === "dual-apparel" ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              {item.kind === "single" && (
                <div className="relative aspect-[16/10] w-full border-b border-nova-line bg-nova-soft/80">
                  <Image
                    src={publicImagePath(item.file)}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain object-center p-4"
                  />
                </div>
              )}

              {item.kind === "dual-apparel" && (
                <div className="grid grid-cols-2 border-b border-nova-line bg-nova-soft/80">
                  {item.files.map(({ file, alt }) => (
                    <div key={file} className="relative aspect-square border-r border-nova-line last:border-r-0">
                      <Image
                        src={publicImagePath(file)}
                        alt={alt}
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-contain object-center p-3 sm:p-4"
                      />
                    </div>
                  ))}
                </div>
              )}

              {item.kind === "text" && (
                <div className="relative aspect-[16/10] w-full border-b border-nova-line bg-gradient-to-br from-nova-soft via-white to-nova-wash/60">
                  <div className="relative flex h-full items-center justify-center px-6">
                    <p className="text-center font-mono text-[10px] uppercase tracking-[0.24em] text-nova-muted sm:text-[11px]">
                      Iterating in public
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-nova-accent sm:text-[11px]">
                  {item.category}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-nova-ink sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-nova-muted sm:text-[15px]">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
