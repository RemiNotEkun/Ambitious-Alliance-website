import Hero from "@/components/Hero";
import ClientStrip from "@/components/ClientStrip";
import Statement from "@/components/Statement";
import Services from "@/components/Services";
import WorkSection from "@/components/WorkSection";
import ProductsBand from "@/components/ProductsBand";
import Process from "@/components/Process";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import Faq from "@/components/Faq";
import ContactBand from "@/components/ContactBand";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <ClientStrip />
      <Statement />
      <Services />
      <WorkSection />
      <ProductsBand />
      <Process />
      <Stats />
      <Team />
      <Faq limit={5} />
      <ContactBand />
    </main>
  );
}