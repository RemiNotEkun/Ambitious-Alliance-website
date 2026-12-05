"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import HeroProjects from "./HeroProjects";
import HeroVisual from "./HeroVisual";

const phrases = [
  "practical solutions.",
  "useful products.",
  "digital experiences.",
];

function useTypewriter(list: string[]) {
  const [text, setText] = useState(list[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let phrase = 0;
    let chars = list[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = list[phrase];
      if (deleting) {
        if (chars > 0) {
          chars -= 1;
          setText(current.slice(0, chars));
          timer = setTimeout(tick, 24);
        } else {
          deleting = false;
          phrase = (phrase + 1) % list.length;
          timer = setTimeout(tick, 260);
        }
      } else if (chars < current.length) {
        chars += 1;
        setText(current.slice(0, chars));
        timer = setTimeout(tick, 55);
      } else {
        deleting = true;
        timer = setTimeout(tick, 2200);
      }
    };

    // Starts fully typed (same as the demo), then begins cycling.
    timer = setTimeout(tick, 2600);
    return () => clearTimeout(timer);
  }, [list]);

  return text;
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const typed = useTypewriter(phrases);

  return (
    <section className="bg-white">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24"
      >
        <div>
          <motion.h1
            variants={item}
            aria-label="We turn ambitious ideas into practical solutions."
            className="font-sans text-[clamp(2.1rem,3.9vw,3.05rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink"
          >
            <span className="block">We turn</span>
            <span className="block font-serif italic underline decoration-brand decoration-[4px] underline-offset-[6px] [text-decoration-skip-ink:none]">
              ambitious ideas
            </span>
            <span className="block min-h-[2.1em]">
              into {typed}
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] animate-caret bg-ink"
              />
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-[30rem] text-[16px] leading-[1.75] text-ink/70"
          >
            We design digital products, build technology and help businesses
            solve meaningful problems. From the first conversation to the
            finished product, we bring creativity, technical expertise and
            business understanding together to make ideas work.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-6"
          >
            <Link
              href="/contact"
              className="rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-brand-600"
            >
              Start a Project
            </Link>
            <Link
              href="/our-work"
              className="text-[15px] font-medium text-ink underline-offset-[6px] transition-colors hover:text-brand-600 hover:underline"
            >
              Explore Our Work
            </Link>
          </motion.div>
        </div>

        <motion.div variants={item}>
          <HeroVisual />
        </motion.div>
      </motion.div>

      <HeroProjects />
    </section>
  );
}