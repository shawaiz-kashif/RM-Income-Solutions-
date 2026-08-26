import Image from "next/image";
import Reveal from "./Reveal";

const PLAN = {
  title: "Upto 1000 Mbps Fibre Broadband Internet",
  icon: "/img/price-1.png",
  priceOld: 60,
  priceNew: 35,
  speedLabel: "Download / Upload a video (100MB)",
  seconds: 6,
  features: [
    "Work, stream & play on several devices",
    "Watch entertainment in 4K",
    "Premium Wi-Fi 6 router included",
    "No contracts, no hidden fees",
  ],
};

export default function Pricing() {
  return (
    <section id="pricing" className="bg-paper py-24">
      <div className="auto-container">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl text-balance">
            Our best-selling package
          </h2>
          <p className="mx-auto mt-3 max-w-md text-center text-ink-soft">
            One simple plan, built to cover everything a household needs.
          </p>
        </Reveal>

        <Reveal delay={90} className="mx-auto mt-12 max-w-md">
          <div className="relative flex flex-col rounded-2xl border-2 border-main bg-surface p-8 shadow-2xl shadow-main/15 transition-all duration-300 hover:-translate-y-1">
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-main px-4 py-1 text-xs font-bold uppercase tracking-widest text-paper">
              Our Main Package
            </span>

            <div className="flex items-start justify-between">
              <h3 className="max-w-[70%] text-lg font-semibold text-ink">
                {PLAN.title}
              </h3>
              <Image src={PLAN.icon} alt="" width={40} height={40} />
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-lg font-semibold text-ink-soft/60 line-through">
                ${PLAN.priceOld.toFixed(2)}
              </span>
              <span className="text-4xl font-bold text-ink">
                ${PLAN.priceNew.toFixed(2)}
              </span>
              <span className="text-sm text-ink-soft">/mo.</span>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                {PLAN.speedLabel}
              </p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink/10">
                <div className="h-full w-3/4 rounded-full bg-main" />
              </div>
              <p className="mt-1 text-sm font-semibold text-main">
                {PLAN.seconds}s
              </p>
            </div>

            <ul className="mt-6 flex-1 space-y-2 text-sm text-ink-soft">
              {PLAN.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="text-main">✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="tel:+18334427620"
              className="mt-8 rounded-full bg-main px-6 py-3 text-center text-sm font-bold text-paper transition-all hover:bg-main-light"
            >
              Call Now
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
