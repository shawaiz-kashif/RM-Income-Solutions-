import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service — RM Income Solution Inc.",
};

export default function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" updated="August 5, 2026">
      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing this website or subscribing to internet service from
          RM Income Solution Inc. (&ldquo;RM Income Solution,&rdquo; &ldquo;we,&rdquo;
          &ldquo;us,&rdquo; or &ldquo;our&rdquo;), you agree to be bound by
          these Terms of Service. If you do not agree to these terms, please
          do not use our website or services.
        </p>
      </section>

      <section>
        <h2>2. Our Service</h2>
        <p>
          RM Income Solution provides residential and business internet connectivity,
          including fibre, cable, satellite, and wireless plans. Available
          speeds, technologies, and pricing vary by address and are confirmed
          at the time of order. Service is provided on a month-to-month
          basis unless a specific promotional term is agreed to in writing.
        </p>
      </section>

      <section>
        <h2>3. Account &amp; Eligibility</h2>
        <p>
          You must be at least 18 years old and able to enter into a binding
          contract to subscribe to RM Income Solution service. You are responsible for
          keeping your account and contact information accurate and current.
        </p>
      </section>

      <section>
        <h2>4. Fees &amp; Billing</h2>
        <p>
          Monthly fees, any applicable setup or equipment charges, and taxes
          will be disclosed before you complete an order. Promotional
          pricing reverts to standard pricing after the promotional period
          ends, and we will provide reasonable advance notice before any
          price change takes effect.
        </p>
      </section>

      <section>
        <h2>5. Acceptable Use</h2>
        <p>
          You agree not to use the service to violate any law, infringe on
          the rights of others, transmit malware, or interfere with the
          integrity or performance of our network or other users&rsquo;
          connections.
        </p>
      </section>

      <section>
        <h2>6. Service Availability</h2>
        <p>
          We work to keep your connection reliable, but occasional
          maintenance, third-party network issues, or events outside our
          control may cause interruptions. We are not liable for
          intermittent outages beyond our reasonable control.
        </p>
      </section>

      <section>
        <h2>7. Cancellation</h2>
        <p>
          You may cancel service at any time by contacting our support team.
          Because most plans are month-to-month, no early termination fee
          applies unless you are on a specific promotional contract that
          says otherwise.
        </p>
      </section>

      <section>
        <h2>8. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, RM Income Solution is not liable for
          indirect, incidental, or consequential damages arising from your
          use of, or inability to use, our services.
        </p>
      </section>

      <section>
        <h2>9. Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. Continued use of our
          services after a change takes effect constitutes acceptance of the
          revised Terms.
        </p>
      </section>

      <section>
        <h2>10. Contact Us</h2>
        <p>
          Questions about these Terms can be sent to{" "}
          <a href="mailto:Contact@rmincomsolution.com">Contact@rmincomsolution.com</a>{" "}
          or by calling{" "}
          <a href="tel:+18334427620">+1 833-442-7620</a>.
        </p>
      </section>
    </LegalPage>
  );
}
