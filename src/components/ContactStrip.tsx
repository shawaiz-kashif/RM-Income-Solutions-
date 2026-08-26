const QUICK_CONTACT = [
  {
    label: "CALL US",
    value: "+1 833-442-7620",
    href: "tel:+18334427620",
  },
  {
    label: "GENERAL ENQUIRIES",
    value: "Contact@rmincomsolution.com",
    href: "mailto:Contact@rmincomsolution.com",
  },
  {
    label: "PLACE AN ORDER",
    value: "Order@rmincomsolution.com",
    href: "mailto:Order@rmincomsolution.com",
  },
];

import Reveal from "./Reveal";

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ContactStrip() {
  return (
    <section id="contact" className="bg-paper py-20">
      <div className="auto-container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl text-balance">
            Talk to us
          </h2>
          <p className="mt-3 text-ink-soft">
            No time to dig around — send a quick message or reach us directly
            below.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-ink/10 bg-surface p-10 text-center">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(26,95,214,0.08), transparent, rgba(26,95,214,0.08))",
              }}
              aria-hidden
            />
            <h3 className="relative text-2xl font-bold text-ink sm:text-3xl">
              Ready to <span className="text-main">Upgrade</span> Your Internet?
            </h3>
            <p className="relative mt-3 max-w-md text-sm text-ink-soft sm:text-base">
              Starting Price Upto $35/mo. No contracts. Check availability now.
            </p>
            <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="tel:+18334427620"
                className="inline-flex items-center gap-2.5 rounded-full bg-main px-7 py-3.5 text-sm font-bold text-paper transition-all hover:-translate-y-0.5 hover:bg-main-light"
              >
                <PhoneIcon className="h-4 w-4" />
                +1 833-442-7620
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-7 py-3.5 text-sm font-bold text-ink transition-colors hover:border-ink/30 hover:bg-ink/5"
              >
                Check Availability →
              </a>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            {QUICK_CONTACT.map((item, i) => (
              <Reveal key={item.label} delay={i * 80}>
                <a
                  href={item.href}
                  className="block rounded-2xl border border-ink/10 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-main/25"
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-main">
                    {item.label}
                  </p>
                  <p className="mt-2 text-base font-semibold text-ink">
                    {item.value}
                  </p>
                </a>
              </Reveal>
            ))}

            <Reveal delay={QUICK_CONTACT.length * 80}>
              <div className="rounded-2xl border border-ink/10 bg-surface p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-main">
                  RM INCOME SOLUTION INC.
                </p>
                <p className="mt-2 text-base font-semibold text-ink">
                  4311 N Ravenswood Ave Ste 231, Chicago, IL 60613, USA
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
