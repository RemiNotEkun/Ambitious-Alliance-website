"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { Person } from "@/data/team";
import Avatar from "./Avatar";

const CARD_W = 250;
const SPREAD = 272;

function CardBody({ person, index }: { person: Person; index: number }) {
  return (
    <>
      <Avatar person={person} index={index} className="aspect-[4/5]" />
      <div className="px-2 pb-1 pt-4">
        <p className="text-[17px] font-semibold leading-snug tracking-tight text-ink">
          {person.name}
        </p>
        <p className="mt-0.5 text-sm text-brand-600">{person.role}</p>
        <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-ink/55">
          {person.focus}
        </p>
      </div>
    </>
  );
}

function FanCard({
  person,
  index,
  total,
  progress,
}: {
  person: Person;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const off = index - (total - 1) / 2;
  const x = useTransform(progress, [0, 1], [off * 4, off * SPREAD]);
  const y = useTransform(progress, [0, 1], [index * -5, Math.abs(off) * 10]);
  const rotate = useTransform(progress, [0, 1], [off * 6, off * 1.6]);

  return (
    <motion.a
      href={`#${person.slug}`}
      style={{
        x,
        y,
        rotate,
        width: CARD_W,
        zIndex: total - Math.round(Math.abs(off)),
      }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="absolute left-1/2 top-1/2 -ml-[125px] -mt-[210px] block rounded-3xl bg-white p-3 shadow-[0_30px_60px_rgba(0,0,0,0.16)] ring-1 ring-black/5"
    >
      <CardBody person={person} index={index} />
    </motion.a>
  );
}

function Fan({ people }: { people: Person[] }) {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });
  const progress = useTransform(scrollYProgress, [0.12, 0.62], [0, 1]);
  const hint = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  return (
    <section className="bg-tint-page px-6 py-4">
      <div ref={track} className="relative mx-auto h-[230vh] max-w-[1200px]">
        <div className="sticky top-24">
          <div className="relative h-[min(78vh,620px)] overflow-hidden rounded-3xl bg-white">
            <motion.p
              style={{ opacity: hint }}
              className="absolute inset-x-0 top-8 text-center text-[13px] font-medium text-brand-600"
            >
              Scroll to meet the network ↓
            </motion.p>
            {people.map((p, i) => (
              <FanCard
                key={p.slug}
                person={p}
                index={i}
                total={people.length}
                progress={progress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Grid({ people }: { people: Person[] }) {
  return (
    <section className="bg-tint-page px-6 py-4">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-3 rounded-3xl bg-white p-4 sm:gap-4 sm:p-8 lg:grid-cols-4">
        {people.map((p, i) => (
          <a
            key={p.slug}
            href={`#${p.slug}`}
            className="block rounded-2xl bg-tint-page p-2.5 transition-transform duration-300 hover:-translate-y-1"
          >
            <CardBody person={p} index={i} />
          </a>
        ))}
      </div>
    </section>
  );
}

export default function ConsultantFan({ people }: { people: Person[] }) {
  const reduced = useReducedMotion();
  const [wide, setWide] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1180px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (wide === null) {
    return <div aria-hidden="true" className="h-[70vh] bg-tint-page" />;
  }
  return wide && !reduced ? <Fan people={people} /> : <Grid people={people} />;
}