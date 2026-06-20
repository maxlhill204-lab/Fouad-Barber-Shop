import Link from "next/link";
import { business } from "@/lib/site";

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/book", label: "Book" },
  { href: "/#location", label: "Visit" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d9ae5f]/20 bg-[#070707]/90 backdrop-blur-xl">
      <nav
        className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8"
        aria-label="Main navigation"
      >
        <Link href="/#top" className="flex items-center gap-3 font-black text-[#fff8ea]">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#f8d98b] via-[#d9ae5f] to-[#a87323] text-[#090806]">
            F
          </span>
          <span>{business.name}</span>
        </Link>
        <div className="hidden items-center gap-8 text-sm font-black text-[#c9bca4] md:flex">
          {navLinks.map((link) => (
            <a key={link.href} className="hover:text-[#f8d98b]" href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a
          className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#d9ae5f]/35 bg-[#161616]/80 px-6 py-3 text-base font-black text-[#fff8ea] transition hover:-translate-y-0.5 hover:border-[#f8d98b]/70 focus:outline-none focus:ring-4 focus:ring-[#d9ae5f]/25"
          href={`tel:${business.phoneHref}`}
        >
          Call now
        </a>
      </nav>
    </header>
  );
}
