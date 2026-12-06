import type { Metadata } from "next";
import PageHero, { Em } from "@/components/PageHero";
import Showcase from "@/components/Showcase";
import ContactBand from "@/components/ContactBand";
import { products } from "@/data/products";
import NeeditDemo from "@/components/NeeditDemo";

export const metadata: Metadata = {
  title: "Products | Ambitious Alliance",
  description:
    "Digital products built by Ambitious Alliance to address practical challenges, including Needit and Biteflow.",
};

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        crumb="Products"
        title={
          <>
            Ideas we are <Em>building</Em>
          </>
        }
        intro="Beyond our client work, we develop products that address practical challenges. Our product ventures reflect our belief in identifying real needs, testing ideas and building solutions around the people who will use them."
      />

      <section className="bg-tint-page px-6 pb-10 pt-4">
        <div className="mx-auto max-w-[1200px] space-y-4">
          {products.map((p, i) => (
            <Showcase
              key={p.slug}
              project={p}
              index={i}
              cta={
                p.slug === "needit"
                  ? { label: "Visit Needit", href: "https://needit.ng" }
                  : undefined
              }
            />
          ))}
        </div>
      </section>
      <NeeditDemo />
      <ContactBand />
    </main>
  );
}