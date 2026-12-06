import type { Metadata } from "next";
import PageHero, { Em } from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Avatar from "@/components/Avatar";
import ContactBand from "@/components/ContactBand";
import { team } from "@/data/team";
import ConsultantFan from "@/components/ConsultantFan";

export const metadata: Metadata = {
  title: "Consultants | Ambitious Alliance",
  description:
    "Our consultancy network brings together professionals with complementary technical backgrounds.",
};

export default function ConsultantsPage() {
  const consultants = team.filter((p) => p.role === "Consultant");

  return (
    <main>
      <PageHero
        crumb="Consultants"
        title={
          <>
            Expertise beyond a single <Em>discipline</Em>
          </>
        }
        intro="Our consultancy network brings together professionals with complementary technical backgrounds. Through project-based collaboration, we connect clients with specialist knowledge relevant to their challenges."
      />
      <ConsultantFan people={consultants} />
      <section className="bg-tint-page px-6 pb-10 pt-4">
        <div className="mx-auto max-w-[1200px] space-y-4">
          {consultants.map((p, i) => (
            <Reveal key={p.slug}>
              <article
                id={p.slug}
                className="grid scroll-mt-32 gap-8 rounded-3xl bg-white p-6 md:p-10 lg:grid-cols-[260px_1fr] lg:gap-14"
              >
                <Avatar
                  person={p}
                  index={i}
                  className="aspect-[4/5] lg:sticky lg:top-32 lg:self-start"
                />
                <div className="py-2">
                  <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
                    {p.name}
                  </h2>
                  <p className="mt-1 text-sm text-brand-600">{p.role}</p>
                  <p className="mt-5 text-[15px] italic leading-relaxed text-ink/60">
                    Areas of Expertise: {p.focus}
                  </p>
                  <div className="mt-6 space-y-5 text-[16px] leading-[1.8] text-ink/70">
                    {p.bio.map((para) => (
                      <p key={para.slice(0, 24)}>{para}</p>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactBand />
    </main>
  );
}