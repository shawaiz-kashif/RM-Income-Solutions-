"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

const PHONE = { display: "+1 217-668-4400", href: "tel:+12176684400" };

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-1.5" : "bg-white/95 py-3"
      }`}
    >
      <div className="auto-container flex items-center justify-between gap-4">
        {/* Left slot: fixed width w-80, matches the right slot below so the
            nav in between lands at the true horizontal center. */}
        <div className="flex w-80 items-center">
          <a href="#home" className="relative block h-28 w-80">
            <Image
              src="/voltix-logo-cropped.svg"
              alt="Voltix"
              fill
              priority
              className="object-contain object-left"
            />
          </a>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-ink hover:text-main-dim transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right slot: same w-80 as the left slot, button pinned to its end. */}
        <div className="hidden w-80 items-center justify-end lg:flex">
          <a
            href={PHONE.href}
            className="group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-full bg-main-dim pl-4 pr-6 py-3 text-white shadow-lg shadow-main-dim/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-main-dim/40 hover:brightness-110"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" aria-hidden />
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <PhoneIcon className="h-4 w-4 text-white" />
              </span>
            </span>
            <span className="text-sm font-bold uppercase tracking-widest whitespace-nowrap">
              Call now
            </span>
          </a>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={PHONE.href}
            aria-label={`Call Voltix at ${PHONE.display}`}
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-main-dim text-white shadow-md shadow-main-dim/30"
          >
            <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" aria-hidden />
            <PhoneIcon className="relative h-[18px] w-[18px]" />
          </a>

          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-md border border-ink/15"
          >
            <span className={`h-0.5 w-5 bg-ink transition-transform ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-ink transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-ink transition-transform ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-ink/10 bg-white">
          <nav className="auto-container flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 text-sm font-semibold text-ink border-b border-ink/5 last:border-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
