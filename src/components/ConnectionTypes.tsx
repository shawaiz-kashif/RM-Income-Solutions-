import Image from "next/image";
import Reveal from "./Reveal";

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CONNECTION_TYPES = [
  {
    title: "Fiber Internet",
    image: "/img/Fiber-Net.jpg",
    text: "Data travels as pulses of light through hair-thin glass lines — the fastest connection available, with equally fast uploads and downloads and virtually no lag.",
    cta: "Explore Fiber",
  },
  {
    title: "Cable Internet",
    image: "/img/Cable-Internet.jpg",
    text: "Delivered over the same coaxial line as cable TV. Fast and dependable, and available to the vast majority of homes without any new wiring.",
    cta: "Explore Cable",
  },
  {
    title: "Satellite Internet",
    image: "/img/Satellite-Internet-New-scaled.jpg",
    text: "Beamed from orbit straight to a dish at your home — the only option built to reach truly rural areas where no cables run at all.",
    cta: "Explore Satellite",
  },
  {
    title: "Wireless Internet",
    image: "/img/Wireless-Internet-scaled.jpg",
    text: "Connects over cellular airwaves instead of a wire, so your service travels with you — set up in minutes, no technician required.",
    cta: "Explore Wireless",
  },
];

export default function ConnectionTypes() {
  return (
    <section id="services" className="bg-paper py-20">
      <div className="auto-container">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl text-balance">
            Choose your connection
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-ink-soft">
            Every user has unique connectivity requirements — whether you need
            blazing-fast speeds, reliable rural coverage, or flexible
            connectivity on the go, we have the right fit for you.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CONNECTION_TYPES.map(({ title, image, text, cta }, i) => (
            <Reveal key={title} delay={i * 90}>
            <div
              className="group overflow-hidden rounded-2xl bg-surface ring-1 ring-ink/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5 hover:ring-main/25"
            >
              <div className="relative aspect-[430/290] w-full overflow-hidden">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>

                <a href="#pricing" className="mt-5 flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-main text-paper transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowIcon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-ink-soft">
                    {cta}
                  </span>
                </a>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
