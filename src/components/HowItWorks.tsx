import Image from "next/image";

const STEPS = [
  {
    icon: "/img/switch-1.png",
    title: "Check your address",
    text: "Find out if we are available in your area. Enter your postcode to see live availability.",
  },
  {
    icon: "/img/switch-2.png",
    title: "Take your pick",
    text: "Compare our fibre packages and choose the speed and price that fits your household.",
  },
  {
    icon: "/img/switch-3.png",
    title: "Get up and running",
    text: "We'll schedule a hassle-free installation and have you online in no time.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-24">
      <div className="auto-container">
        <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl text-balance">
          How to switch?
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title} className="relative text-center">
              {i < STEPS.length - 1 && (
                <div
                  className="pointer-events-none absolute right-[-20%] top-9 hidden h-px w-[40%] border-t border-dashed border-ink/20 lg:block"
                  aria-hidden
                />
              )}
              <div className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-surface p-4">
                <Image src={step.icon} alt="" width={40} height={40} />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 text-sm text-ink-soft mx-auto max-w-xs">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
