"use client";

import Image from "next/image";
import { useState } from "react";

type Plan = {
  title: string;
  icon: string;
  price12: number;
  price24: number;
  speedLabel: string;
  seconds: number;
  features: string[];
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    title: "150 Mbps Fibre Broadband",
    icon: "/img/price-1.png",
    price12: 29,
    price24: 59,
    speedLabel: "Download / Upload a video (100MB)",
    seconds: 6,
    features: [
      "Work, stream & play on several devices",
      "Watch entertainment in 4K",
      "Premium Wi-Fi 6 router included",
    ],
  },
  {
    title: "300 Mbps Fibre Broadband",
    icon: "/img/price-2.png",
    price12: 59,
    price24: 99,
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
    price12: 109,
    price24: 199,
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
  const [term, setTerm] = useState<"12" | "24">("12");

  return (
    <section id="pricing" className="bg-surface py-24">
      <div className="auto-container">
        <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl text-balance">
          Big savings on our best-selling packages
        </h2>

        <div className="mt-8 flex justify-center">
          <div role="tablist" aria-label="Contract length" className="inline-flex rounded-full bg-white p-1 shadow-sm">
            {(["12", "24"] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={term === t}
                onClick={() => setTerm(t)}
                className={`min-h-11 rounded-full px-6 py-3 text-sm font-bold transition-colors ${
                  term === t ? "bg-main-dim text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                {t} Month
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.title}
              className={`flex flex-col rounded-2xl border p-8 ${
                plan.featured
                  ? "border-main-dim bg-white shadow-2xl scale-[1.03]"
                  : "border-ink/10 bg-white"
              }`}
            >
              <div className="flex items-start justify-between">
                <h3 className="max-w-[70%] text-lg font-semibold text-ink">
                  {plan.title}
                </h3>
                <Image src={plan.icon} alt="" width={40} height={40} />
              </div>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-sm text-ink-soft">$</span>
                <span className="text-4xl font-bold text-ink">
                  {term === "12" ? plan.price12 : plan.price24}
                </span>
                <span className="text-sm text-ink-soft">/month</span>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                  {plan.speedLabel}
                </p>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface">
                  <div className="h-full w-3/4 rounded-full bg-main" />
                </div>
                <p className="mt-1 text-sm font-semibold text-main-dim">{plan.seconds}s</p>
              </div>

              <ul className="mt-6 flex-1 space-y-2 text-sm text-ink-soft">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-main-dim">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 rounded-full px-6 py-3 text-center text-sm font-bold transition-all ${
                  plan.featured
                    ? "bg-main-dim text-white hover:brightness-110"
                    : "border border-ink/15 text-ink hover:border-main-dim hover:text-main-dim"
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
