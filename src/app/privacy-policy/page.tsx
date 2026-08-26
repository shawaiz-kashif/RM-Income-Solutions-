import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — RM Income Solution Inc.",
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="August 5, 2026">
      <section>
        <h2>1. Information We Collect</h2>
        <p>
          When you use our website or request service, we may collect
          information you provide directly &mdash; such as your name, email
          address, phone number, service address, and the contents of any
          message you send us &mdash; along with basic technical data like
          your IP address and browser type.
        </p>
      </section>

      <section>
        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>To check service availability at your address and prepare a quote</li>
          <li>To respond to inquiries submitted through our contact form or phone line</li>
          <li>To set up, bill, and support your account if you become a customer</li>
          <li>To improve our website and service offerings</li>
        </ul>
      </section>

      <section>
        <h2>3. Communications Consent</h2>
        <p>
          By submitting your information through our website, you agree to
          our <a href="/terms-of-service">Terms of Service</a>, this Privacy
          Policy, and our{" "}
          <a href="/e-sign-disclosure">E-Sign Disclosure</a>. You expressly
          consent to receive communications about home internet services
          &mdash; including autodialed or prerecorded/artificial voice
          calls, SMS/text messages, and emails &mdash; from RM Income Solution Inc
          at the number and email you provided, even if your number is on a
          state or federal Do Not Call registry. Consent is not required as
          a condition of purchase. Message frequency may vary; message and
          data rates may apply. Reply STOP to opt out or HELP for help. You
          may withdraw consent anytime per this Privacy Policy.
        </p>
      </section>

      <section>
        <h2>4. Withdrawing Consent</h2>
        <p>
          You can opt out of text messages at any time by replying STOP to
          any message we send, or withdraw consent to calls or emails by
          contacting us at{" "}
          <a href="mailto:Contact@rmincomsolution.com">Contact@rmincomsolution.com</a>{" "}
          or <a href="tel:+18334427620">+1 833-442-7620</a>. Withdrawing
          consent does not affect the lawfulness of communications sent
          before your request.
        </p>
      </section>

      <section>
        <h2>5. Sharing of Information</h2>
        <p>
          We do not sell your personal information. We may share it with
          service providers who help us operate our business (such as
          billing, network, and customer support partners), and only to the
          extent necessary for them to perform those services on our
          behalf.
        </p>
      </section>

      <section>
        <h2>6. Data Security</h2>
        <p>
          We use reasonable administrative and technical safeguards to
          protect the information you share with us. No method of
          transmission or storage is completely secure, so we cannot
          guarantee absolute security.
        </p>
      </section>

      <section>
        <h2>7. Your Choices</h2>
        <p>
          You may ask us to access, correct, or delete the personal
          information we hold about you at any time by contacting us using
          the details below.
        </p>
      </section>

      <section>
        <h2>8. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The
          &ldquo;Last updated&rdquo; date at the top of this page reflects
          the most recent revision.
        </p>
      </section>

      <section>
        <h2>9. Contact Us</h2>
        <p>
          Questions about this Privacy Policy can be sent to{" "}
          <a href="mailto:Contact@rmincomsolution.com">Contact@rmincomsolution.com</a>{" "}
          or by calling <a href="tel:+18334427620">+1 833-442-7620</a>.
        </p>
      </section>
    </LegalPage>
  );
}
