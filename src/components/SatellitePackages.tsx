import Image from "next/image";

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SATELLITE_PLANS = [
  {
    label: "PACKAGE-1",
    tier: "Select",
    data: "100/100 GB",
    priceOld: 74.99,
    priceNew: 49.99,
    description: "For small households — up to 50 Mbps, 100GB priority data",
    features: ["Browse, shop, social media", "Stream music & podcasts", "HD streaming"],
  },
  {
    label: "PACKAGE-2",
    tier: "Elite",
    data: "200/200 GB",
    priceOld: 89.99,
    priceNew: 64.99,
    description: "For active households — up to 100 Mbps, 200GB priority data",
    features: [
      "Browse, shop, social media",
      "Stream music & podcasts",
      "Video-conferencing",
      "HD streaming",
      "Strategy & role-playing games",
    ],
  },
  {
    label: "PACKAGE-3",
    tier: "Fusion",
    data: "200/200 GB",
    priceOld: 119.99,
    priceNew: 94.99,
    description: "Responsive, low latency — up to 100 Mbps, 200GB priority data",
    features: [
      "Browse, shop, social media",
      "Stream music & podcasts",
      "Video-conferencing",
      "HD streaming",
      "Multi-player, real-time gaming",
    ],
  },
];

export default function SatellitePackages() {
  return (
    <section className="bg-surface py-24">
      <div className="auto-container">
        <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl text-balance">
          Satellite Internet Packages
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-ink-soft">
          No fibre or cable in your area yet? These Voltix satellite plans
          keep you connected anywhere.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SATELLITE_PLANS.map((plan) => (
            <div
              key={plan.label}
              className="flex flex-col rounded-2xl border border-ink/10 bg-white p-8"
            >
              <div className="relative h-8 w-32">
                <Image
                  src="/voltix-logo-cropped.svg"
                  alt="Voltix"
                  fill
                  className="object-contain object-left"
                />
              </div>

              <p className="mt-6 text-sm font-bold text-main-dim">
                <span className="underline underline-offset-2">{plan.label}</span>{" "}
                <span className="text-ink">{plan.tier}</span>
              </p>

              <p className="mt-3 text-lg font-bold text-ink">{plan.data}</p>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-lg font-semibold text-ink-soft/60 line-through">
                  ${plan.priceOld}
                </span>
                <span className="text-3xl font-bold text-main-dim">${plan.priceNew}</span>
              </div>

              <p className="mt-3 text-sm text-ink-soft">{plan.description}</p>

              <ul className="mt-6 space-y-3 border-t border-ink/10 pt-6 text-sm text-ink-soft">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <CheckIcon className="h-4 w-4 shrink-0 text-main-dim" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-8 rounded-lg bg-main-dim px-6 py-3 text-center text-sm font-bold text-white transition-all hover:brightness-110"
              >
                Order Package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
