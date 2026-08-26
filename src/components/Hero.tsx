import ContactForm from "./ContactForm";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-paper pt-48 pb-24 lg:pt-56 lg:pb-32"
    >
      {/* Ambient glow + faint grid texture, matching the reference site's
          hero treatment: ellipse radial gradients, not solid shapes. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 20% 30%, rgba(26,95,214,0.10) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(26,95,214,0.06) 0%, transparent 60%)",
        }}
        aria-hidden
      />
      <div
        className="bg-grid-texture pointer-events-none absolute inset-0"
        aria-hidden
      />

      <div className="auto-container relative grid items-start gap-12 lg:grid-cols-[1fr_460px]">
        <Reveal>
          <h1 className="text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl text-balance">
            Get Ultra Fast <span className="text-main">Unlimited Speed</span>{" "}
            Internet
          </h1>
          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-base text-ink-soft">Starting Price Upto</span>
            <span className="text-5xl font-black tracking-tight text-main sm:text-6xl">
              $35
            </span>
            <span className="text-lg font-medium text-ink-soft">/mo</span>
          </div>
          <p className="mt-6 max-w-lg text-lg text-ink-soft">
            Ethical, sustainable internet provider. Shop our range of internet
            packages to find the one that&apos;s right for you.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#pricing"
              className="rounded-full bg-main px-8 py-4 text-sm font-bold text-paper transition-all hover:-translate-y-0.5 hover:bg-main-light"
            >
              Find your area
            </a>
            <a
              href="#services"
              className="rounded-full border border-ink/15 px-8 py-4 text-sm font-bold text-ink transition-colors hover:border-ink/30 hover:bg-ink/5"
            >
              Our Service
            </a>
          </div>
          <a
            href="tel:+18334427620"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-main"
          >
            Prefer to call? +1 833-442-7620
          </a>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm variant="flashy" />
        </Reveal>
      </div>
    </section>
  );
}
