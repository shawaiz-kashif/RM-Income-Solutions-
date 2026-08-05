"use client";

import { useState } from "react";
import ContactForm from "./ContactForm";

export default function HeroLaptop() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <div
        className="pointer-events-none absolute -inset-10 rounded-full bg-white/5 blur-2xl"
        aria-hidden
      />

      {/* Laptop shell */}
      <div className="relative rounded-[28px] bg-gradient-to-b from-[#f1f1f3] to-[#dcdce0] p-3 shadow-2xl sm:p-4">
        {/* Bezel bar: lives outside the flipping screen, so the Back control
            stays fixed here instead of scrolling away with the form. */}
        <div className="relative flex h-6 items-center justify-center">
          <span className="h-1.5 w-1.5 rounded-full bg-black/15" aria-hidden />
          {flipped && (
            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="absolute left-1 top-1/2 -translate-y-1/2 flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold text-ink-soft/80 transition-colors hover:text-main-dim"
            >
              ← Back
            </button>
          )}
        </div>

        {/* Screen: flip-card. The clipping/rounding lives on this OUTER frame,
            which never rotates — putting overflow-hidden on the same element
            that has transform-style:preserve-3d makes browsers flatten the
            3D children, breaking backface-visibility. */}
        <div className="[perspective:1800px]">
          <div className="relative aspect-[16/11.5] w-full overflow-hidden rounded-lg bg-white shadow-inner">
            <div
              className={`relative h-full w-full transition-transform duration-700 ease-in-out [transform-style:preserve-3d] ${
                flipped ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              {/* Front face */}
              <div className="absolute inset-0 flex flex-col [backface-visibility:hidden]">
                <div className="flex items-center gap-1.5 border-b border-ink/5 px-4 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-red-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-main" />
                </div>

                <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
                  <div
                    className="relative flex h-24 w-24 items-center justify-center rounded-full sm:h-28 sm:w-28"
                    style={{
                      background:
                        "conic-gradient(var(--color-main) 0% 92%, rgba(36,31,48,0.08) 92% 100%)",
                    }}
                  >
                    <div className="flex h-[86%] w-[86%] flex-col items-center justify-center rounded-full bg-white">
                      <span className="text-2xl font-bold text-ink sm:text-3xl">940</span>
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-soft">
                        Mbps
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-ink sm:text-base">
                      Your Voltix speed, live.
                    </p>
                    <p className="mt-1 text-xs text-ink-soft sm:text-sm">
                      Blazing fast, zero drops.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFlipped(true)}
                    className="rounded-full bg-main-dim px-6 py-2.5 text-xs font-bold text-white transition-all hover:brightness-110 sm:text-sm"
                  >
                    Contact Us
                  </button>
                </div>
              </div>

              {/* Back face */}
              <div className="absolute inset-0 overflow-y-auto [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <ContactForm embedded />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Laptop base */}
      <div className="mx-auto h-4 w-[92%] rounded-b-2xl bg-gradient-to-b from-[#d6d6da] to-[#bcbcc2] shadow-lg" />
      <div className="mx-auto h-1.5 w-1/5 rounded-b-md bg-[#adadb3]" />
    </div>
  );
}
