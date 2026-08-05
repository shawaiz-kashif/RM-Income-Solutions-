import ContactForm from "./ContactForm";

const QUICK_CONTACT = [
  {
    label: "CALL US",
    value: "+1 217-668-4400",
    href: "tel:+12176684400",
  },
  {
    label: "GENERAL ENQUIRIES",
    value: "Contact@voltixcomms.com",
    href: "mailto:Contact@voltixcomms.com",
  },
  {
    label: "PLACE AN ORDER",
    value: "Order@voltixcomms.com",
    href: "mailto:Order@voltixcomms.com",
  },
];

export default function ContactStrip() {
  return (
    <section id="contact" className="bg-surface py-20">
      <div className="auto-container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl text-balance">
            Talk to us
          </h2>
          <p className="mt-3 text-ink-soft">
            No time to dig around — send a quick message or reach us directly
            below.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />

          <div className="flex flex-col gap-6">
            {QUICK_CONTACT.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-main-dim">
                  {item.label}
                </p>
                <p className="mt-2 text-base font-semibold text-ink">
                  {item.value}
                </p>
              </a>
            ))}

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-main-dim">
                VOLTIX COMMS INC.
              </p>
              <p className="mt-2 text-sm text-ink-soft">
                1320 S Michigan Ave, Chicago, IL 60605, USA
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
