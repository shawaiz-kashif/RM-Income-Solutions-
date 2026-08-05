import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ConnectionTypes from "@/components/ConnectionTypes";
import Pricing from "@/components/Pricing";
import TrustStrip from "@/components/TrustStrip";
import SpeedTable from "@/components/SpeedTable";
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
        <Pricing />
        <TrustStrip />
        <SpeedTable />
        <Faq />
        <Testimonials />
        <ContactStrip />
      </main>
      <Footer />
    </>
  );
}
