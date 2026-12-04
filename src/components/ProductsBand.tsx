import Link from "next/link";
import Reveal from "./Reveal";

const products = [
  {
    name: "Needit",
    text: "A buyer-led marketplace where buyers post what they need and sellers respond with offers.",
    tag: "needit.ng",
    href: "https://needit.ng",
  },
  {
    name: "Biteflow",
    text: "A digital ordering product being developed for food businesses.",
    tag: "In development",
    href: undefined,
  },
];

const cardClass =
  "block h-full rounded-2xl border border-white/10 bg-white/5 p-7 transition-colors duration-300 hover:border-gold/60";

export default function ProductsBand() {
  return (
    <section className="bg-tint-page px-6 pb-10">
      <div className="mx-auto grid max-w-[1200px] gap-12 rounded-3xl bg-ink px-6 py-16 text-white md:px-16 md:py-20 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-[13px] font-medium text-gold">
            Beyond Client Projects
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em]">
            Beyond <span className="font-serif italic">client</span> projects
          </h2>
          <p className="mt-5 max-w-md text-[16px] leading-[1.75] text-white/65">
            We also develop our own products. By exploring everyday challenges
            and building solutions around real needs, we put the same
            principles we apply to client projects into practice.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-block rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-brand-600"
          >
            Explore Our Products
          </Link>
        </Reveal>

        <div className="grid gap-4">
          {products.map((p, i) => {
            const inner = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {p.name}
                  </h3>
                  <span className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
                    {p.tag}
                  </span>
                </div>
                <p className="mt-4 text-[15px] leading-[1.7] text-white/65">
                  {p.text}
                </p>
              </>
            );
            return (
              <Reveal key={p.name} delay={i * 0.1}>
                {p.href ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClass}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cardClass}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}