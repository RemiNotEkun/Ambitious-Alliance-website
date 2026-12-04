import Link from "next/link";
import Reveal from "./Reveal";

export function Em({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-serif italic underline decoration-brand decoration-[4px] underline-offset-[6px] [text-decoration-skip-ink:none]">
      {children}
    </span>
  );
}

type PageHeroProps = {
  title: React.ReactNode;
  intro?: string;
  crumb: string;
};

export default function PageHero({ title, intro, crumb }: PageHeroProps) {
  return (
    <section className="bg-tint-page px-6 pb-4 pt-2">
      <Reveal>
        <div className="mx-auto max-w-[1200px] rounded-3xl bg-white px-6 py-16 text-center md:py-24">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-[clamp(2.25rem,5vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink">
              {title}
            </h1>
            {intro && (
              <p className="mx-auto mt-6 max-w-xl text-[17px] leading-[1.75] text-ink/65">
                {intro}
              </p>
            )}
            <p className="mt-6 text-sm text-ink/50">
              <Link href="/" className="transition-colors hover:text-brand-600">
                Home
              </Link>
              <span className="mx-1.5">›</span>
              {crumb}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}