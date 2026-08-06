import Image from "next/image";

const USEFUL_LINKS = [
  { label: "About Us", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Pricing Plan", href: "#pricing" },
  { label: "Contact Us", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-deep pt-20 pb-8">
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-main/20 blur-3xl" aria-hidden />

      <div className="auto-container relative grid gap-10 sm:grid-cols-2 lg:grid-cols-3 pb-14">
        <div>
          <div className="relative inline-flex h-16 w-56 items-center rounded-xl bg-paper px-3 shadow-sm shadow-black/5">
            <Image
              src="/Final-logo.PNG"
              alt="Voltex Comm Inc"
              fill
              sizes="208px"
              className="object-contain object-left p-2"
            />
          </div>
          <p className="mt-5 text-sm text-ink-soft">
            Voltex Comms Inc. — ethical, sustainable broadband connectivity
            for every home.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
            Useful Links
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-ink-soft">
            {USEFUL_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-main transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
            Contact Info
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-ink-soft">
            <li>1320 S Michigan Ave, Chicago, IL 60605, USA</li>
            <li>
              <a href="tel:+12176684400" className="hover:text-main transition-colors">
                +1 217-668-4400
              </a>
            </li>
            <li>
              <a href="mailto:Contact@voltixcomms.com" className="hover:text-main transition-colors">
                Contact@voltixcomms.com
              </a>
            </li>
            <li>
              <a href="mailto:Order@voltixcomms.com" className="hover:text-main transition-colors">
                Order@voltixcomms.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="auto-container relative flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-6 text-xs text-ink-soft sm:flex-row">
        <p>© {new Date().getFullYear()} Voltex Comms Inc. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="/terms-of-service" className="hover:text-main transition-colors">Terms and conditions</a>
          <a href="/privacy-policy" className="hover:text-main transition-colors">Privacy policy</a>
          <a href="#contact" className="hover:text-main transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
