"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

function Node({
  progress,
  at,
  left,
}: {
  progress: MotionValue<number>;
  at: number;
  left: string;
}) {
  const bg = useTransform(progress, [at - 0.03, at], ["#E5E5E5", "#FE6601"]);
  const scale = useTransform(progress, [at - 0.03, at, at + 0.05], [1, 1.5, 1]);

  return (
    <motion.span
      style={{ left, x: "-50%", y: "-50%", backgroundColor: bg, scale }}
      className="absolute top-1/2 h-3 w-3 rounded-full ring-4 ring-white"
    />
  );
}

export default function ProcessTrack({ count }: { count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "start 0.35"],
  });
  const fill = useTransform(scrollYProgress, [0.04, 0.96], [0, 1]);

  return (
    <div ref={ref} className="relative mt-14 hidden h-3 lg:block">
      <div className="absolute inset-x-[10%] top-1/2 -mt-px h-0.5 rounded-full bg-ink/10" />
      <motion.div
        style={{ scaleX: fill, originX: 0 }}
        className="absolute inset-x-[10%] top-1/2 -mt-px h-0.5 rounded-full bg-brand"
      />
      {Array.from({ length: count }, (_, i) => (
        <Node
          key={i}
          progress={scrollYProgress}
          at={0.04 + (i / (count - 1)) * 0.92}
          left={`${((i + 0.5) / count) * 100}%`}
        />
      ))}
    </div>
  );
}