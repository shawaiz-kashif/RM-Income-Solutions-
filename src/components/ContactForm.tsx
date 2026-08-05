"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

type ContactFormProps = {
  /** Strips the card chrome (shadow/rounding/large padding) for use inside another frame, e.g. the hero laptop screen. */
  embedded?: boolean;
  /** Shows a "Back" control above the form, e.g. to flip the laptop screen back to its front face. */
  onBack?: () => void;
};

export default function ContactForm({ embedded = false, onBack }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [consented, setConsented] = useState(false);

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

  const wrapperClass = embedded
    ? "flex h-full flex-col bg-white p-5 sm:p-6"
    : "rounded-2xl bg-white p-8 shadow-sm sm:p-10";

  if (status === "success") {
    return (
      <div className={`${embedded ? "flex h-full flex-col" : ""} items-center justify-center text-center ${wrapperClass}`}>
        {onBack && !embedded && (
          <button
            type="button"
            onClick={onBack}
            className="mb-4 self-start text-xs font-semibold text-ink-soft hover:text-main-dim"
          >
            ← Back
          </button>
        )}
        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-main/15 text-2xl text-main-dim">
            ✓
          </div>
          <h3 className="mt-5 text-xl font-semibold text-ink">Message sent</h3>
          <p className="mt-2 max-w-xs text-sm text-ink-soft">
            Thanks for reaching out — a member of the Voltix team will get back
            to you shortly.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-6 text-sm font-semibold text-main-dim hover:underline"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={wrapperClass}>
      {onBack && !embedded && (
        <button
          type="button"
          onClick={onBack}
          className="mb-3 self-start text-xs font-semibold text-ink-soft hover:text-main-dim"
        >
          ← Back
        </button>
      )}

      <div className={`grid gap-3 sm:grid-cols-2 ${embedded ? "mt-1" : "mt-4 sm:mt-6 sm:gap-5"}`}>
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
            className="mt-1.5 w-full rounded-lg border border-ink/15 px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-main-dim sm:mt-2 sm:px-4 sm:py-3"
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
            className="mt-1.5 w-full rounded-lg border border-ink/15 px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-main-dim sm:mt-2 sm:px-4 sm:py-3"
            placeholder="jane@example.com"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className="mt-1.5 w-full rounded-lg border border-ink/15 px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-main-dim sm:mt-2 sm:px-4 sm:py-3"
            placeholder="(555) 123-4567"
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
            rows={embedded ? 2 : 4}
            className="mt-1.5 w-full resize-none rounded-lg border border-ink/15 px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-main-dim sm:mt-2 sm:px-4 sm:py-3"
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
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-ink/25 text-main-dim accent-main-dim focus:ring-main-dim"
            />
            <span className={`text-ink-soft ${embedded ? "text-[11px] leading-snug" : "text-xs leading-relaxed"}`}>
              By checking this box, I confirm that I am voluntarily submitting
              this form and expressly authorize Voltix Comms Inc. to contact
              me regarding my inquiry, requested services, or account-related
              matters.
            </span>
          </label>
        </div>
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm font-medium text-red-600">
          Something went wrong sending your message. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting" || !consented}
        className={`w-full min-h-11 rounded-full bg-main-dim px-6 py-3 text-sm font-bold text-white transition-all hover:brightness-110 disabled:opacity-60 ${embedded ? "mt-3" : "mt-4 sm:mt-6 sm:w-auto"}`}
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
