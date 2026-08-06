"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const TESTIMONIALS = [
  {
    rating: 4.5,
    title: "Amazing and satisfying service they provide…",
    text: "Find out if we are available in your area. Are you looking for a particular provider — this switch was seamless.",
    date: "2 days ago",
  },
  {
    rating: 4.5,
    title: "Community fiber service is very quick & cool…",
    text: "Installation was fast, the router works great out of the box, and speeds are exactly as advertised.",
    date: "4 hours ago",
  },
  {
    rating: 4,
    title: "Great value for the speed you get…",
    text: "Switched from our old provider and haven't looked back — support was helpful every step of the way.",
    date: "1 week ago",
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 text-rating" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = rating - i >= 1;
        const half = !filled && rating - i > 0;
        return (
          <span key={i}>
            {filled ? "★" : half ? "⯪" : "☆"}
          </span>
        );
      })}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-paper py-24">
      <div className="auto-container">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl text-balance">
            Award-winning broadband!
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.title} delay={i * 90}>
            <div
              onMouseEnter={() => setActive(i)}
              className={`rounded-2xl border bg-surface p-8 transition-all duration-300 hover:-translate-y-1 ${
                active === i ? "border-main shadow-xl shadow-main/10" : "border-ink/10"
              }`}
            >
              <Stars rating={t.rating} />
              <h3 className="mt-4 text-base font-semibold text-ink">{t.title}</h3>
              <p className="mt-3 text-sm text-ink-soft">{t.text}</p>
              <p className="mt-4 text-xs font-medium text-ink-soft/70">{t.date}</p>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
