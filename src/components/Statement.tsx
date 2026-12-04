"use client";
import Frame from "./Frame";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

function parse(text: string) {
  let italic = false;
  return text.split(" ").map((raw) => {
    if (raw.startsWith("*")) italic = true;
    const entry = { word: raw.replaceAll("*", ""), italic };
    if (raw.includes("*") && !raw.startsWith("*")) italic = false;
    return entry;
  });
}

const words = parse(
  "Every business starts with an idea of what could be better. At Ambitious Alliance, we work with entrepreneurs, established businesses and organisations to turn that ambition into *useful products*, *stronger digital experiences* and *better ways of working*."
);

function Word({
  children,
  progress,
  range,
  italic,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  italic: boolean;
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <span className="mr-[0.25em] inline-block">
      <motion.span style={{ opacity }} className={italic ? "font-serif italic" : undefined}>
        {children}
      </motion.span>
    </span>
  );
}

export default function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  });

  return (
        <section className="bg-tint-page px-6 py-4">
      <Frame>
      <div ref={ref} className="mx-auto max-w-[980px]">
        <p className="text-[13px] font-medium text-brand-600">
          Built around your ambition
        </p>
        <p className="mt-6 text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium leading-[1.3] tracking-[-0.02em] text-ink">
          {words.map((w, i) => {
            const start = (i / words.length) * 0.85;
            return (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[start, start + 0.15]}
                italic={w.italic}
              >
                {w.word}
              </Word>
            );
          })}
        </p>
      </div>
     </Frame>
    </section>
  );
}