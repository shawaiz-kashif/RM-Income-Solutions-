import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ConnectionTypes from "@/components/ConnectionTypes";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import TrustStrip from "@/components/TrustStrip";
import Packages from "@/components/Packages";
import HowItWorks from "@/components/HowItWorks";
import Faq from "@/components/Faq";
import Testimonials from "@/components/Testimonials";
import ContactStrip from "@/components/ContactStrip";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <ConnectionTypes />
        <Services />
        <Pricing />
        <TrustStrip />
        <Packages />
        <HowItWorks />
        <Faq />
        <Testimonials />
        <ContactStrip />
      </main>
      <Footer />
    </>
  );
}
