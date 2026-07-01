import { THINK_TANK_FEATURES } from "@/data/thinkTankSite";

function FeatureIcon({ type }: { type: (typeof THINK_TANK_FEATURES)[number]["icon"] }) {
  const cls = "h-5 w-5 text-[#c5a059]";
  switch (type) {
    case "pin":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "shield":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M12 3l8 3v6c0 5-3.5 9-8 9s-8-4-8-9V6l8-3z" />
        </svg>
      );
    case "route":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M4 6h10l2 4H8l-2 4h12" />
        </svg>
      );
    case "clock":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4l3 2" />
        </svg>
      );
    case "parking":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M9 3h4.5A5.5 5.5 0 0 1 19 8.5 5.5 5.5 0 0 1 13.5 14H11v7H9V3zm2 2v7h2.5a3.5 3.5 0 0 0 0-7H11z" />
        </svg>
      );
  }
}

export function ThinkTankFeaturesBar() {
  return (
    <section className="border-b border-white/10 bg-[#111]" aria-label="Highlights">
      <div className="mx-auto grid max-w-[90rem] grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
        {THINK_TANK_FEATURES.map((feature) => (
          <div key={feature.title} className="flex flex-col items-center px-4 py-5 text-center sm:px-5">
            <FeatureIcon type={feature.icon} />
            <h2 className="mt-3 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-white sm:text-xs">
              {feature.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-white/55">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
