"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";

const ITEM = 190;
const names = projects.map((p) => p.shortName);

export default function ClientStrip() {
  const [index, setIndex] = useState(0);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setInstant(false);
      setIndex((i) => i + 1);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="bg-tint-page">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-6 py-14 md:flex-row md:items-center md:gap-10">
        <p className="shrink-0 text-sm font-semibold text-ink">
          Organisations we work with:
        </p>

        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <motion.div
            className="flex"
            animate={{ x: -index * ITEM }}
            transition={
              instant
                ? { duration: 0 }
                : { duration: 0.9, ease: [0.65, 0, 0.35, 1] }
            }
            onAnimationComplete={() => {
              // After sliding onto the duplicate set, jump back to the start unseen.
              if (index >= names.length) {
                setInstant(true);
                setIndex(0);
              }
            }}
          >
            {[...names, ...names].map((name, i) => (
              <span
                key={`${name}-${i}`}
                style={{ width: ITEM }}
                className="shrink-0 text-center text-xl font-bold tracking-tight text-ink/45 transition-colors hover:text-ink"
              >
                {name}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}