"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinkClass =
  "inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md px-3 py-2 text-[12px] font-medium text-nova-slate transition-colors duration-[var(--cauris-duration-hover)] ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-nova-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-nova-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-nova-paper md:min-h-0 md:px-2 md:text-[13px]";

const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/demos", label: "Demos" },
  { href: "/cauris", label: "Cauris" },
  { href: "/rangeos", label: "RangeOS™" },
  { href: "/dashboardos", label: "DashboardOS" },
  { href: "/about", label: "About" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  if (
    pathname?.startsWith("/light-demo") ||
    pathname === "/demo" ||
    pathname?.startsWith("/demo/") ||
    pathname === "/rangeos-demo"
  ) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-nova-line/90 bg-glass-header">
      <div className="container-brand grid min-h-[4.25rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-y-3 py-3 md:grid-cols-[auto_1fr_auto] md:gap-y-0 md:py-0">
        <Link
          href="/"
          className="col-start-1 row-start-1 flex min-w-0 items-center gap-3 text-sm font-semibold tracking-tight text-nova-ink"
        >
          <span className="relative shrink-0 overflow-hidden rounded-md ring-1 ring-nova-line">
            <Image
              src="/logo.png"
              alt="SCS Nova"
              width={36}
              height={36}
              className="h-9 w-9 rounded-md object-contain"
              priority
            />
          </span>
          <span className="font-display hidden truncate text-[15px] tracking-[-0.02em] lg:inline">
            SCS Nova
          </span>
        </Link>

        <nav
          className="col-span-2 row-start-2 -mx-1 flex justify-start gap-x-1 overflow-x-auto border-t border-nova-line/70 px-1 pt-3 sm:justify-center sm:gap-x-2 md:col-span-1 md:col-start-2 md:row-start-1 md:mx-0 md:overflow-visible md:border-t-0 md:px-0 md:pt-0"
          aria-label="Main navigation"
        >
          {nav.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === item.href
                : pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`${navLinkClass} ${
                  isActive
                    ? "bg-nova-soft text-nova-ink ring-1 ring-nova-line"
                    : "text-nova-slate"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/services#request-services"
            className={`text-nova-accent-deep ${navLinkClass} hover:text-nova-ink`}
          >
            Contact
          </Link>
        </nav>

        <Link
          href="/services#request-services"
          className="col-start-2 row-start-1 inline-flex min-h-[44px] items-center justify-self-end rounded-md border border-nova-line bg-white px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-nova-ink shadow-nova-sm transition-colors hover:border-nova-accent/40 hover:text-nova-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-nova-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-nova-paper md:col-start-3 md:min-h-0 md:px-3 md:py-1.5"
        >
          Start
        </Link>
      </div>
    </header>
  );
}
