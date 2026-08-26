"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

type ContactFormProps = {
  /** "flashy" is the big glowing hero variant; "default" is the plain card used in the Talk to Us section. */
  variant?: "default" | "flashy";
};

const inputClass =
  "mt-1.5 w-full rounded-lg border border-ink/15 bg-ink/[0.03] px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft/50 focus:border-main focus:ring-4 focus:ring-main/10 sm:mt-2 sm:px-4 sm:py-3";

const legalLinkClass = "text-main underline underline-offset-2 hover:text-main-light";

function ConsentText() {
  return (
    <>
      By submitting your information, you agree to our{" "}
      <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" className={legalLinkClass}>
        Terms of Service
      </a>
      ,{" "}
      <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className={legalLinkClass}>
        Privacy Policy
      </a>
      , and{" "}
      <a href="/e-sign-disclosure" target="_blank" rel="noopener noreferrer" className={legalLinkClass}>
        E-Sign Disclosure
      </a>
      . You expressly consent to receive communications about home internet
      services — including autodialed or prerecorded/artificial voice calls,
      SMS/text messages, and emails — from RM Income Solution Inc at the number and
      email you provided, even if your number is on a state or federal Do Not
      Call registry. Consent is not required as a condition of purchase.
      Message frequency may vary; message and data rates may apply. Reply
      STOP to opt out or HELP for help. You may withdraw consent anytime per
      our{" "}
      <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className={legalLinkClass}>
        Privacy Policy
      </a>
      .
    </>
  );
}

export default function ContactForm({ variant = "default" }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [consented, setConsented] = useState(false);
  const flashy = variant === "flashy";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
      setConsented(false);
    } catch {
      setStatus("error");
    }
  };

  const wrapperClass = flashy
    ? "relative overflow-hidden rounded-3xl border border-ink/10 bg-surface p-8 shadow-2xl shadow-black/40 sm:p-9"
    : "rounded-2xl border border-ink/10 bg-surface p-8 sm:p-10";

  if (status === "success") {
    return (
      <div className={`flex flex-col items-center justify-center text-center ${wrapperClass}`}>
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-main/15 text-2xl text-main">
          ✓
        </div>
        <h3 className="mt-5 text-xl font-semibold text-ink">Message sent</h3>
        <p className="mt-2 max-w-xs text-sm text-ink-soft">
          Thanks for reaching out — a member of the RM Income Solution team
          will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-main hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={wrapperClass}>
      {flashy && (
        <>
          <div
            className="pointer-events-none absolute inset-x-[20%] top-0 h-[3px] bg-gradient-to-r from-transparent via-main to-transparent"
            aria-hidden
          />
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-main/20 bg-main/10 px-4 py-1.5 text-xs font-semibold text-main">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-main" aria-hidden />
            Get a callback in minutes
          </div>
          <h2 className="text-2xl font-bold text-ink">Check plans in your area</h2>
          <p className="mt-1 text-sm text-ink-soft">
            Tell us a bit about what you need — we&apos;ll reply as fast as we can.
          </p>
        </>
      )}

      <div className={`grid gap-3 sm:grid-cols-2 ${flashy ? "mt-6" : "mt-4 sm:mt-6 sm:gap-5"}`}>
        <div className="sm:col-span-1">
          <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
            placeholder="Jane Doe"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="jane@example.com"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={inputClass}
            placeholder="(555) 123-4567"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="zip" className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Zip Code
          </label>
          <input
            id="zip"
            name="zip"
            type="text"
            inputMode="numeric"
            pattern="\d{5}"
            maxLength={5}
            required
            autoComplete="postal-code"
            className={inputClass}
            placeholder="60613"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={flashy ? 3 : 4}
            className={`resize-none ${inputClass}`}
            placeholder="How can we help?"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              name="consent"
              required
              checked={consented}
              onChange={(e) => setConsented(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-ink/25 bg-ink/[0.03] text-main accent-main focus:ring-main"
            />
            <span className="text-[11px] leading-relaxed text-ink-soft">
              <ConsentText />
            </span>
          </label>
        </div>
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm font-medium text-red-400">
          Something went wrong sending your message. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting" || !consented}
        className={`w-full min-h-11 rounded-full bg-main px-6 py-3 text-sm font-bold text-paper transition-all hover:-translate-y-0.5 hover:bg-main-light disabled:opacity-60 disabled:hover:translate-y-0 ${
          flashy ? "mt-6 shadow-lg shadow-main/25 hover:shadow-xl hover:shadow-main/30" : "mt-4 sm:mt-6 sm:w-auto"
        }`}
      >
        {status === "submitting" ? "Sending…" : flashy ? "Check My Options →" : "Send Message"}
      </button>
    </form>
  );
}
