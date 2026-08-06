import Image from "next/image";
import Reveal from "./Reveal";

const ITEMS = [
  { icon: "/img/broadband-1.png", text: "Only a £2 out of contract increase" },
  { icon: "/img/broadband-2.png", text: "No mid-contract price hikes" },
  { icon: "/img/broadband-3.png", text: "Hassle free installation" },
  { icon: "/img/broadband-4.png", text: "High-quality router included" },
  { icon: "/img/broadband-5.png", text: "Largest and fastest 100% full fibre broadband" },
];

function TrustItem({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex shrink-0 items-center gap-4">
      <Image src={icon} alt="" width={40} height={40} className="shrink-0" />
      <span className="whitespace-nowrap text-base font-semibold text-ink-soft">{text}</span>
    </div>
  );
}

export default function TrustStrip() {
  return (
    <section className="bg-paper py-16">
      <div className="auto-container">
        <Reveal>
          <h2 className="text-center text-2xl font-bold text-ink sm:text-3xl text-balance">
            Switch to better broadband in this new year
          </h2>
        </Reveal>
      </div>

      {/* Full-bleed, seamlessly looping marquee: the track renders the item
          list twice back-to-back and animates exactly -50%, so the moment
          the first copy scrolls off, the second is in the identical
          position — no visible seam, no dead stop after the last item. */}
      <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-20 hover:[animation-play-state:paused]">
          {[...ITEMS, ...ITEMS].map((item, i) => (
            <TrustItem key={i} icon={item.icon} text={item.text} />
          ))}
        </div>
      </div>
    </section>
  );
}
