import Image from "next/image";

const SERVICE_LINKS = [
  "TV & Streaming",
  "Unlimited Call",
  "Broadband",
  "WIFI Services",
  "Wi-Fi In Every Room",
  "TV & Calls bundles available",
];

const USEFUL_LINKS = [
  { label: "About Us", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Pricing Plan", href: "#pricing" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Contact Us", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-deep pt-20 pb-8">
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-main/20 blur-3xl" aria-hidden />

      <div className="auto-container relative grid gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="relative h-14 w-52">
            <Image
              src="/voltix-logo-cropped.svg"
              alt="Voltix"
              fill
              className="object-contain object-left brightness-0 invert"
            />
          </div>
          <p className="mt-5 text-sm text-white/60">
            Voltix Comms Inc. — ethical, sustainable broadband connectivity
            for every home.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">
            Company Services
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            {SERVICE_LINKS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">
            Useful Links
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            {USEFUL_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">
            Contact Info
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            <li>1320 S Michigan Ave, Chicago, IL 60605, USA</li>
            <li>
              <a href="tel:+12176684400" className="hover:text-white transition-colors">
                +1 217-668-4400
              </a>
            </li>
            <li>
              <a href="mailto:Contact@voltixcomms.com" className="hover:text-white transition-colors">
                Contact@voltixcomms.com
              </a>
            </li>
            <li>
              <a href="mailto:Order@voltixcomms.com" className="hover:text-white transition-colors">
                Order@voltixcomms.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="auto-container relative flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row">
        <p>© {new Date().getFullYear()} Voltix Comms Inc. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Terms and conditions</a>
          <a href="#" className="hover:text-white transition-colors">Privacy policy</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
