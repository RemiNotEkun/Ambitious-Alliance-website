import type { Metadata } from "next";
import PageHero, { Em } from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Process from "@/components/Process";
import ContactBand from "@/components/ContactBand";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services | Ambitious Alliance",
  description:
    "Product design, web development, branding, app development, aerial photography and technical consultancy.",
};

const chips = ["bg-tint-orange", "bg-tint-gold", "bg-tint-black"];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        crumb="Services"
        title={
          <>
            What we <Em>do</Em>
          </>
        }
        intro="Our services span product design, web development, app development, aerial photography and technical consultancy. Whether you need to establish your digital presence, develop a new product or solve a technical challenge, we bring the right expertise to the table."
      />

      <section className="bg-tint-page px-6 pb-10 pt-4">
        <div className="mx-auto max-w-[1200px] space-y-4">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <article
                id={s.slug}
                className="grid scroll-mt-32 gap-8 rounded-3xl bg-white p-8 md:p-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
              >
                <div>
                  <p className="font-serif text-6xl italic leading-none text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-5 text-[clamp(1.6rem,3vw,2.2rem)] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
                    {s.title}
                  </h2>
                </div>

                <div>
                  <p className="text-[16px] leading-[1.8] text-ink/70">
                    {s.description}
                  </p>
                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
                    Our work includes
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.includes.map((item) => (
                      <li
                        key={item}
                        className={`rounded-full px-4 py-2 text-[13.5px] text-ink ${chips[i % chips.length]}`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  {s.note && (
                    <p className="mt-6 text-sm leading-relaxed text-ink/55">
                      {s.note}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Process />
      <ContactBand />
    </main>
  );
}