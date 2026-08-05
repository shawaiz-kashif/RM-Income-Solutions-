import Image from "next/image";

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

const SERVICES = [
  { icon: "/img/service-1.png", title: "Largest & fastest network" },
  { icon: "/img/service-2.png", title: "No out of contract price increases" },
  { icon: "/img/service-3.png", title: "No line rental required" },
  { icon: "/img/service-4.png", title: "100% full fibred right into your home" },
  { icon: "/img/service-5.png", title: "High-quality router included" },
  { icon: "/img/service-6.png", title: "TV & Calls bundles available" },
];

// Six cells laid out as 1 col (mobile) / 2 cols (sm) / 3 cols (lg). Since 6
// divides evenly by both 2 and 3, each breakpoint's "last column" and "last
// row" can be computed directly rather than relying on Tailwind's `divide-*`,
// which puts a stray border on the first item of every new grid row.
function cellBorders(i: number) {
  const total = SERVICES.length;
  const mobileBottom = i < total - 1;
  const smRight = (i + 1) % 2 !== 0;
  const smBottom = i < total - 2;
  const lgRight = (i + 1) % 3 !== 0;
  const lgBottom = i < total - 3;

  return [
    "border-ink/10",
    mobileBottom ? "border-b" : "border-b-0",
    smRight ? "sm:border-r" : "sm:border-r-0",
    smBottom ? "sm:border-b" : "sm:border-b-0",
    lgRight ? "lg:border-r" : "lg:border-r-0",
    lgBottom ? "lg:border-b" : "lg:border-b-0",
  ].join(" ");
}

export default function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="auto-container">
        <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl text-balance">
          Ride with Confidence
        </h2>

        <div className="mt-14 overflow-hidden rounded-2xl border border-ink/10 shadow-sm">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <div
                key={service.title}
                className={`group flex flex-col items-center px-8 py-10 text-center transition-colors hover:bg-surface/60 ${cellBorders(i)}`}
              >
                <Image src={service.icon} alt="" width={56} height={56} className="h-14 w-14" />
                <h3 className="mt-5 text-lg font-bold text-ink text-balance">{service.title}</h3>
                <a href="#pricing" className="mt-5 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-main-dim text-white transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-ink-soft">
                    Read More
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
