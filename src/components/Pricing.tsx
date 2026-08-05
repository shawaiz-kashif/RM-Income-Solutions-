import Image from "next/image";

type Plan = {
  title: string;
  icon: string;
  priceOld: number;
  priceNew: number;
  speedLabel: string;
  seconds: number;
  features: string[];
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    title: "300 Mbps Fibre Broadband",
    icon: "/img/price-1.png",
    priceOld: 60,
    priceNew: 35,
    speedLabel: "Download / Upload a video (100MB)",
    seconds: 6,
    features: [
      "Work, stream & play on several devices",
      "Watch entertainment in 4K",
      "Premium Wi-Fi 6 router included",
    ],
  },
  {
    title: "500 Mbps Fibre Broadband",
    icon: "/img/price-2.png",
    priceOld: 75,
    priceNew: 50,
    speedLabel: "Download / Upload a video (300MB)",
    seconds: 10,
    features: [
      "Built for smart homes with dozens of devices",
      "Made for gaming with virtually no lag",
      "Premium Wi-Fi 6 router included",
    ],
    featured: true,
  },
  {
    title: "1000 Mbps Fibre Broadband",
    icon: "/img/price-3.png",
    priceOld: 90,
    priceNew: 70,
    speedLabel: "Download / Upload a video (1GB)",
    seconds: 20,
    features: [
      "Ultra-fast speeds for large smart homes",
      "Ideal for immersive gaming & streaming",
      "Premium Wi-Fi 7 router included",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-paper py-24">
      <div className="auto-container">
        <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl text-balance">
          Big savings on our best-selling packages
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.title}
              className={`flex flex-col rounded-2xl border bg-surface p-8 ${
                plan.featured
                  ? "border-main shadow-2xl shadow-main/10 scale-[1.03]"
                  : "border-ink/10"
              }`}
            >
              <div className="flex items-start justify-between">
                <h3 className="max-w-[70%] text-lg font-semibold text-ink">
                  {plan.title}
                </h3>
                <Image src={plan.icon} alt="" width={40} height={40} />
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-lg font-semibold text-ink-soft/60 line-through">
                  ${plan.priceOld.toFixed(2)}
                </span>
                <span className="text-4xl font-bold text-ink">
                  ${plan.priceNew.toFixed(2)}
                </span>
                <span className="text-sm text-ink-soft">/mo.</span>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                  {plan.speedLabel}
                </p>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-3/4 rounded-full bg-main" />
                </div>
                <p className="mt-1 text-sm font-semibold text-main">{plan.seconds}s</p>
              </div>

              <ul className="mt-6 flex-1 space-y-2 text-sm text-ink-soft">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-main">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="tel:+12176684400"
                className={`mt-8 rounded-full px-6 py-3 text-center text-sm font-bold transition-all ${
                  plan.featured
                    ? "bg-main text-paper hover:bg-main-light"
                    : "border border-ink/15 text-ink hover:border-main hover:text-main"
                }`}
              >
                CHECK AVAILABILITY
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
