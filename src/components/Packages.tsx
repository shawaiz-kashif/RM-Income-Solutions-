import Image from "next/image";

const PACKAGES = [
  {
    image: "/img/package-1.jpg",
    title: "TV & Streaming",
    text: "Get your favourite TV shows and 60,000+ hours of on-demand content, all bundled into your broadband plan.",
    cta: "Explore TV",
  },
  {
    image: "/img/package-2.jpg",
    title: "Unlimited Call",
    text: "Stay connected with unlimited home phone calls included at no extra cost on every package.",
    cta: "Explore Calls",
  },
  {
    image: "/img/package-3.jpg",
    title: "Wi-Fi In Every Room",
    text: "Full-fibre coverage engineered to reach every room in your home, with zero dead zones.",
    cta: "Explore Wi-Fi",
  },
];

export default function Packages() {
  return (
    <section className="relative overflow-hidden bg-deep py-24">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-main/30 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" aria-hidden />

      <div className="auto-container relative">
        <h2 className="text-center text-3xl font-bold text-white sm:text-4xl text-balance">
          Get everything from your package
        </h2>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div key={pkg.title} className="overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm">
              <div className="relative aspect-[430/290] w-full">
                <Image src={pkg.image} alt={pkg.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white">{pkg.title}</h3>
                <p className="mt-2 text-sm text-white/60">{pkg.text}</p>
                <a
                  href="#pricing"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-main"
                >
                  {pkg.cta}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
