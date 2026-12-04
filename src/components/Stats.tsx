"use client";
import Frame from "./Frame";
import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import Reveal from "./Reveal";

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) => Math.round(v));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, { duration: 2, ease: "easeOut" });
    return () => controls.stop();
  }, [inView, to, value]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

const stats = [
  {
    value: 8,
    label: "Client projects",
    text: "Websites and digital platforms for organisations across different sectors.",
    color: "text-brand-600",
  },
  {
    value: 6,
    label: "Core services",
    text: "From product design to technical consultancy.",
    color: "text-gold-600",
  },
  {
    value: 4,
    label: "Specialist consultants",
    text: "A project-based network with complementary technical backgrounds.",
    color: "text-ink",
  },
  {
    value: 2,
    label: "Products of our own",
    text: "Needit and Biteflow.",
    color: "text-brand-600",
  },
];

export default function Stats() {
  return (
        <section className="bg-tint-page px-6 pb-10 pt-4">
      <Frame>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-medium text-brand-600">Who We Are</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
            Founded in Abuja in{" "}
            <span className="font-serif italic">July 2024</span>
          </h2>
          <p className="mt-5 text-[16px] leading-[1.75] text-ink/65">
            We bring together business strategy, design and technology to help
            organisations build, improve and grow.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-2xl bg-white p-8">
                <p
                  className={`text-5xl font-medium tracking-tight ${s.color}`}
                >
                  <Counter to={s.value} />
                </p>
                <p className="mt-4 text-[15px] font-semibold text-ink">
                  {s.label}
                </p>
                <p className="mt-2 text-[13.5px] leading-[1.7] text-ink/60">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Frame>
    </section>
  );
}