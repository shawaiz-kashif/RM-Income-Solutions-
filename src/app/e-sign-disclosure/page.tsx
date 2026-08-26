import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "E-Sign Disclosure — RM Income Solution Inc.",
};

export default function ESignDisclosure() {
  return (
    <LegalPage title="E-Sign Disclosure" updated="August 5, 2026">
      <section>
        <h2>1. Consent to Electronic Records</h2>
        <p>
          By submitting a form on our website, you agree that RM Income
          Solution Inc. may provide disclosures, agreements, and other communications
          related to your inquiry or service electronically &mdash; by
          email, SMS, or on our website &mdash; instead of in paper form.
        </p>
      </section>

      <section>
        <h2>2. Hardware &amp; Software Requirements</h2>
        <p>
          To receive and retain electronic records, you&rsquo;ll need a
          device with internet access, a current web browser, an active
          email address, and the ability to save or print documents (such
          as a PDF viewer).
        </p>
      </section>

      <section>
        <h2>3. Withdrawing Consent</h2>
        <p>
          You may withdraw your consent to receive electronic records at any
          time by contacting us at{" "}
          <a href="mailto:Contact@rmincomsolution.com">Contact@rmincomsolution.com</a>{" "}
          or <a href="tel:+18334427620">+1 833-442-7620</a>. Withdrawing
          consent will not affect the validity of any electronic
          communications sent to you before we process your request.
        </p>
      </section>

      <section>
        <h2>4. Requesting a Paper Copy</h2>
        <p>
          You may request a paper copy of any electronic record we&rsquo;ve
          sent you by contacting us using the details above. We may charge a
          reasonable fee to cover the cost of providing paper copies.
        </p>
      </section>

      <section>
        <h2>5. Updating Your Contact Information</h2>
        <p>
          It&rsquo;s your responsibility to keep your email address and
          phone number on file with us up to date so that you continue to
          receive electronic communications.
        </p>
      </section>
    </LegalPage>
  );
}
