"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What is broadband internet, and how does it differ from other types of internet services?",
    a: "Broadband internet is a high-speed internet service that provides fast and reliable connectivity to access the internet. It transmits data over cable, fibre optic, or DSL lines, making it possible to stream videos, play online games, and download large files quickly and efficiently.",
  },
  {
    q: "What is the process for canceling my broadband service, and are there any fees associated with early termination?",
    a: "You can cancel anytime by contacting our support team. Depending on your contract length, an early termination fee may apply if you cancel before the minimum term ends — we'll always confirm the exact amount before you commit to canceling.",
  },
  {
    q: "How can I check if broadband internet is available in my area?",
    a: "Use the availability checker at the top of this page — enter your postcode and we'll instantly show you which packages and speeds are available at your address.",
  },
  {
    q: "What type of equipment do I need to use your broadband service?",
    a: "A high-quality wireless router is included free with every package, along with the necessary cabling for installation. No extra equipment purchase is required to get started.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="bg-deep py-24">
      <div className="auto-container max-w-3xl">
        <h2 className="text-center text-3xl font-bold text-white sm:text-4xl text-balance">
          Asked Questions
        </h2>

        <div className="mt-12 space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen ? "border-main bg-white/5" : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="flex w-full items-center gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="shrink-0 text-xs font-bold text-main">
                    QA:{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-sm font-semibold text-white">
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 text-white/60 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▾
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pl-[4.25rem] text-sm leading-relaxed text-white/60">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
