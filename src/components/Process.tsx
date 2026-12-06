import Reveal from "./Reveal";
import { tints, type Tone } from "@/lib/tints";
import ProcessTrack from "./ProcessTrack";

const steps: { title: string; text: string; tone: Tone }[] = [
  {
    title: "Discovery and Alignment",
    text: "We discuss your goals, requirements, audience and constraints to establish a shared understanding of the project.",
    tone: "orange",
  },
  {
    title: "Design and Planning",
    text: "We define the solution, agree the scope and establish the approach before moving into execution.",
    tone: "gold",
  },
  {
    title: "Development and Delivery",
    text: "We bring the agreed solution to life, sharing progress and incorporating feedback at relevant stages.",
    tone: "black",
  },
  {
    title: "Review and Launch",
    text: "We review and test the work, address agreed refinements and prepare the solution for delivery or launch.",
    tone: "orange",
  },
  {
    title: "Ongoing Support",
    text: "Where required, we agree further support, improvements and maintenance as the solution evolves.",
    tone: "gold",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-tint-page px-6 pb-10">
      <div className="mx-auto max-w-[1200px] rounded-3xl bg-white px-6 py-16 md:px-10 md:py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-medium text-brand-600">Our Process</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
            From idea to <span className="font-serif italic">execution</span>
          </h2>
          <p className="mt-5 text-[16px] leading-[1.75] text-ink/65">
            We believe the best results come from understanding the problem
            before building the solution.
          </p>
        </Reveal>

        <ProcessTrack count={steps.length} />

        <div className="mt-14 grid overflow-hidden rounded-2xl md:grid-cols-2 lg:mt-6 lg:grid-cols-5">
          {steps.map((s, i) => {
            const t = tints[s.tone];
            return (
              <Reveal key={s.title} delay={i * 0.08} className="h-full">
                <div
                  className={`group flex h-full flex-col rounded-2xl p-6 text-ink transition-colors duration-300 ${t.card}`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full text-sm font-semibold transition-colors duration-300 ${t.icon}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {i < steps.length - 1 && (
                      <svg
                        viewBox="0 0 24 24"
                        className="hidden h-4 w-4 opacity-50 lg:block"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                      </svg>
                    )}
                  </div>
                  <h3 className="mt-8 text-[16px] font-semibold leading-snug tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.7] opacity-70">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}