import type { Metadata } from "next";
import PageHero, { Em } from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Avatar from "@/components/Avatar";
import ContactBand from "@/components/ContactBand";
import { team } from "@/data/team";
import { tints, type Tone } from "@/lib/tints";
import FlightToAbuja from "@/components/FlightToAbuja";

export const metadata: Metadata = {
  title: "About | Ambitious Alliance",
  description:
    "Ambitious Alliance Nigeria Limited is a digital solutions and technology company founded in July 2024 in Abuja, Nigeria.",
};

const values: { title: string; text: string; tone: Tone }[] = [
  {
    title: "Innovation",
    text: "We embrace change and continuously seek new ways to improve digital experiences.",
    tone: "orange",
  },
  {
    title: "Excellence",
    text: "We uphold high standards in quality, service delivery and customer satisfaction.",
    tone: "gold",
  },
  {
    title: "Integrity",
    text: "We operate with honesty, transparency and a strong commitment to ethical business practices.",
    tone: "black",
  },
  {
    title: "Customer-Centric Approach",
    text: "Our clients are at the heart of everything we do, and we prioritise their needs at every step.",
    tone: "orange",
  },
  {
    title: "Sustainability & Growth",
    text: "We focus on long-term solutions that promote business growth and industry sustainability.",
    tone: "gold",
  },
];

const reasons = [
  [
    "Business-minded approach",
    "We consider the business objective behind every project, not just its technical requirements.",
  ],
  [
    "Design and technology together",
    "Our creative and technical capabilities allow us to connect the user experience with practical development decisions.",
  ],
  [
    "Solutions built around you",
    "We take time to understand your organisation, audience and priorities before recommending an approach.",
  ],
  [
    "Specialist expertise",
    "We draw on relevant professional expertise when a project requires knowledge beyond our core capabilities.",
  ],
  [
    "Long-term thinking",
    "We consider maintainability, usability and future growth, and agree support arrangements that fit each project.",
  ],
  [
    "Clear communication",
    "We believe in honest conversations, defined expectations and collaboration throughout the project.",
  ],
];

const facts = [
  ["Founded", "July 2024"],
  ["Based in", "Abuja, Nigeria"],
  ["Registration", "RC 7700826"],
  ["Our work", "Client engagements and our own digital products"],
];

const panel =
  "mx-auto max-w-[1200px] rounded-3xl bg-white px-6 py-16 md:px-16 md:py-20";
const h2 =
  "mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink";

export default function AboutPage() {
  const founders = team.filter((p) => p.role === "Co-Founder");

  return (
    <main>
      <PageHero
        crumb="About"
        title={
          <>
            Good ideas deserve <Em>thoughtful execution</Em>
          </>
        }
        intro="Ambitious Alliance Nigeria Limited is a digital solutions and technology company founded in July 2024 in Abuja, Nigeria. We bring together business strategy, design and technology to help organisations build, improve and grow."
      />

      {/* Story */}
      <section className="bg-tint-page px-6 pb-4 pt-4">
        <div className={`${panel} grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20`}>
          <Reveal>
            <p className="text-[13px] font-medium text-brand-600">Who We Are</p>
            <h2 className={h2}>
              Our <span className="font-serif italic">story</span>
            </h2>
            <div className="mt-6 space-y-5 text-[16px] leading-[1.8] text-ink/70">
              <p>
                Our story began with a shared belief that good ideas deserve
                thoughtful execution. We recognised that businesses often need
                more than a website or an application. They need a partner who
                understands what they are trying to achieve and can translate
                that ambition into a solution that works.
              </p>
              <p>
                Today, our work combines client engagements with the
                development of our own digital products. We collaborate with
                specialist professionals across different technical
                disciplines, bringing relevant expertise to each project. Our
                ambition is to build a company that creates lasting value
                through the problems it solves and the products it brings to
                life.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="divide-y divide-ink/10 rounded-2xl bg-tint-gold px-7">
              {facts.map(([k, v]) => (
                <div key={k} className="py-5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
                    {k}
                  </dt>
                  <dd className="mt-1.5 text-[17px] font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

            <FlightToAbuja />

      {/* Mission & Vision */}
      <section className="bg-tint-page px-6 py-4">
        <div className="mx-auto grid max-w-[1200px] gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-3xl bg-ink p-10 text-white md:p-14">
              <p className="text-[13px] font-medium text-gold">Our Mission</p>
              <p className="mt-5 text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.5] tracking-[-0.01em]">
                To provide innovative, efficient, and scalable digital
                solutions that transform businesses, enhance brand visibility,
                and drive sustainable growth.
              </p>
              <p className="mt-6 text-[15px] leading-[1.8] text-white/60">
                We are committed to delivering cutting-edge technologies and
                high-quality services that enable businesses to achieve their
                full potential in a competitive landscape.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <div className="h-full rounded-3xl bg-tint-gold p-10 text-ink md:p-14">
              <p className="text-[13px] font-medium text-brand-600">Our Vision</p>
              <p className="mt-5 text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.5] tracking-[-0.01em]">
                To be a leading force in the digital transformation space,
                empowering businesses with technology-driven solutions and
                strategic insights that redefine industry standards.
              </p>
              <p className="mt-6 text-[15px] leading-[1.8] text-ink/60">
                Our goal is to become a trusted partner for organisations
                seeking to establish a strong digital presence, streamline
                operations, and drive long-term success.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-tint-page px-6 py-4">
        <div className={panel}>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[13px] font-medium text-brand-600">What guides us</p>
            <h2 className={h2}>
              Our core <span className="font-serif italic">values</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => {
              const t = tints[v.tone];
              return (
                <Reveal key={v.title} delay={i * 0.07} className="h-full">
                  <div
                    className={`group flex h-full flex-col rounded-2xl p-6 text-ink transition-colors duration-300 ${t.card}`}
                  >
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full text-sm font-semibold transition-colors duration-300 ${t.icon}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-8 text-[16px] font-semibold leading-snug tracking-tight">
                      {v.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-[1.7] opacity-70">
                      {v.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-tint-page px-6 py-4">
        <div className={panel}>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[13px] font-medium text-brand-600">The difference</p>
            <h2 className={h2}>
              Why choose <span className="font-serif italic">us?</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {reasons.map(([title, text], i) => (
              <Reveal key={title} delay={(i % 2) * 0.08}>
                <div className="flex gap-5">
                  <span className="font-serif text-3xl italic leading-none text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-tight text-ink">
                      {title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.75] text-ink/65">
                      {text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="bg-tint-page px-6 pb-10 pt-4">
        <div className={panel}>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[13px] font-medium text-brand-600">Leadership</p>
            <h2 className={h2}>
              Meet our <span className="font-serif italic">founders</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {founders.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1} className="h-full">
                <article className="grid h-full gap-6 rounded-2xl bg-tint-page p-5 sm:grid-cols-[180px_1fr]">
                  <Avatar person={p} index={i} className="aspect-[4/5]" />
                  <div className="py-2 pr-2">
                    <h3 className="text-xl font-semibold tracking-tight text-ink">
                      {p.name}
                    </h3>
                    <p className="text-sm text-brand-600">{p.role}</p>
                    <p className="mt-4 text-[14.5px] leading-[1.75] text-ink/65">
                      {p.bio[0]}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </main>
  );
}