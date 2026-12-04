import type { Metadata } from "next";
import PageHero, { Em } from "@/components/PageHero";
import WorkList from "@/components/WorkList";
import ContactBand from "@/components/ContactBand";

export const metadata: Metadata = {
  title: "Our Work | Ambitious Alliance",
  description:
    "Selected websites and digital platforms delivered by Ambitious Alliance for organisations across different sectors.",
};

export default function OurWorkPage() {
  return (
    <main>
      <PageHero
        crumb="Our Work"
        title={
          <>
            Our <Em>work</Em>
          </>
        }
        intro="We work with organisations across different sectors to create digital experiences that reflect their purpose and support their goals."
      />
      <WorkList />
      <ContactBand />
    </main>
  );
}