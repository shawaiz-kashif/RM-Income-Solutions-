import HeroLaptop from "./HeroLaptop";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-paper pt-48 pb-24 lg:pt-56 lg:pb-32"
    >
      {/* Bold organic blobs on white, matching the reference template's
          pattern but in Voltix's own green/violet palette. */}
      <div
        className="animate-blob-float pointer-events-none absolute -top-32 -right-40 h-[420px] w-[420px] bg-accent/90 sm:h-[520px] sm:w-[520px]"
        style={{ borderRadius: "42% 58% 65% 35% / 45% 45% 55% 55%" }}
        aria-hidden
      />
      <div
        className="animate-blob-float-slow pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 bg-main sm:h-52 sm:w-52"
        style={{ borderRadius: "58% 42% 35% 65% / 55% 40% 60% 45%" }}
        aria-hidden
      />

      <div className="auto-container relative grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h1 className="text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl text-balance">
            Get Ultra Fast Unlimited Speed Internet
          </h1>
          <p className="mt-6 max-w-lg text-lg text-ink-soft">
            Ethical, sustainable internet provider. Shop our range of internet
            packages to find the one that&apos;s right for you.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-main-dim px-8 py-4 text-sm font-bold text-white transition-all hover:brightness-110"
            >
              Find your area
            </a>
            <a
              href="#services"
              className="rounded-full border border-ink/15 px-8 py-4 text-sm font-bold text-ink transition-colors hover:border-main-dim hover:text-main-dim"
            >
              Our Service
            </a>
          </div>
        </div>

        <HeroLaptop />
      </div>
    </section>
  );
}
