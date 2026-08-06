import Reveal from "./Reveal";

function PinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 21s7-6.5 7-11.5A7 7 0 105 9.5C5 14.5 12 21 12 21z"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth={1.8} />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M4 20V10M12 20V4M20 20v-7"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const STEPS = [
  {
    number: "01",
    icon: PinIcon,
    title: "Check Your Area",
    text: "Enter your zip code or call us to see which providers and speeds are available at your address.",
  },
  {
    number: "02",
    icon: PhoneIcon,
    title: "Talk To An Expert",
    text: "Our team will match you with the best plan based on your needs, budget, and location.",
  },
  {
    number: "03",
    icon: ChartIcon,
    title: "Get Connected",
    text: "Receive your equipment, plug it in, and enjoy blazing-fast internet in under 15 minutes.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-paper py-24">
      <div className="auto-container">
        <Reveal>
          <p className="text-center text-xs font-bold uppercase tracking-widest text-main">
            How It Works
          </p>
          <h2 className="mt-3 text-center text-3xl font-bold text-ink sm:text-4xl text-balance">
            Get Online in <span className="text-main">3 Simple Steps</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 sm:grid-cols-3">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={i * 90}>
              <div className="group text-center">
                <div className="relative mx-auto h-[72px] w-[72px]">
                  <div className="flex h-full w-full items-center justify-center rounded-2xl bg-surface transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                    <Icon className="h-8 w-8 text-main" />
                  </div>
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-main text-xs font-bold text-paper">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm text-ink-soft">{step.text}</p>
              </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
