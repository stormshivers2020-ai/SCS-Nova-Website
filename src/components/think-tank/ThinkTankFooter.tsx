import Link from "next/link";
import { THINK_TANK_SITE } from "@/data/thinkTankSite";

export function ThinkTankFooter() {
  const { address, phone, phoneTel, email, social } = THINK_TANK_SITE;
  const fullAddress = `${address.line1}, ${address.city}, ${address.state} ${address.zip}`;

  return (
    <footer className="bg-black px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[90rem] gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c5a059]/50 text-sm font-bold text-[#c5a059]">
              TT
            </span>
            <p className="font-display text-xl uppercase tracking-[0.08em] text-white">Think Tank Cowork</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/60">{fullAddress}</p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c5a059]">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            <li>
              <Link href={`tel:${phoneTel}`} className="hover:text-[#c5a059]">
                {phone}
              </Link>
            </li>
            <li>
              <Link href={`mailto:${email}`} className="hover:text-[#c5a059]">
                {email}
              </Link>
            </li>
            <li>
              <Link href={THINK_TANK_SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#c5a059]">
                Directions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c5a059]">Follow us</p>
          <ul className="mt-3 flex gap-4">
            <li>
              <Link href={social.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-white/70 hover:text-[#c5a059]">
                LinkedIn
              </Link>
            </li>
            <li>
              <Link href={social.facebook} target="_blank" rel="noopener noreferrer" className="text-sm text-white/70 hover:text-[#c5a059]">
                Facebook
              </Link>
            </li>
            <li>
              <Link href={social.instagram} target="_blank" rel="noopener noreferrer" className="text-sm text-white/70 hover:text-[#c5a059]">
                Instagram
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-[90rem] border-t border-white/10 pt-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Think Tank Cowork · Bel Air, Maryland
      </p>
    </footer>
  );
}
