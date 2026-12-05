"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

const W = 1000;
const H = 560;
const START = { x: 90, y: 440 };
const END = { x: 790, y: 330 };
const PATH = `M${START.x} ${START.y} C 260 110, 560 40, ${END.x} ${END.y}`;
const pct = (v: number, total: number) => `${(v / total) * 100}%`;
const PIN = { left: pct(END.x, W), top: pct(END.y, H) };

function GatePhoto({ className = "" }: { className?: string }) {
  const [ok, setOk] = useState(true);

  if (!ok) {
    return (
      <div className={`grid place-items-center bg-ink ${className}`}>
        <span className="font-serif text-[clamp(4rem,14vw,10rem)] italic text-gold/80">
          Abuja
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/abuja-gate.jpg"
      alt="The Abuja City Gate"
      onError={() => setOk(false)}
      className={`object-cover ${className}`}
    />
  );
}

function Caption() {
  return (
    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-24 text-white md:p-12 md:pt-32">
      <p className="text-[13px] font-medium text-gold">Where we are</p>
      <h3 className="mt-2 text-[clamp(1.8rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em]">
        Abuja, <span className="font-serif italic">Nigeria</span>
      </h3>
      <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/75">
        18, Favoured Lane, Clobek Crown Estate, Lugbe, FCT, Abuja. Founded in
        July 2024.
      </p>
    </div>
  );
}

function Flight() {
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const measure = useRef<SVGPathElement>(null);

  const { scrollYProgress: p } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });

  const flight = useTransform(p, [0.04, 0.55], [0, 1]);
  const planeOpacity = useTransform(p, [0.52, 0.62], [1, 0]);
  const introOpacity = useTransform(p, [0.4, 0.55], [1, 0]);
  const clip = useTransform(
    p,
    [0.55, 0.92],
    [
      `circle(0% at ${PIN.left} ${PIN.top})`,
      `circle(150% at ${PIN.left} ${PIN.top})`,
    ]
  );
  const photoScale = useTransform(p, [0.55, 0.95], [1.18, 1]);
  const captionOpacity = useTransform(p, [0.84, 0.96], [0, 1]);
  const captionY = useTransform(p, [0.84, 0.96], [24, 0]);

  const left = useMotionValue(pct(START.x, W));
  const top = useMotionValue(pct(START.y, H));
  const rot = useMotionValue(-40);

  const place = useCallback(
    (v: number) => {
      const path = measure.current;
      const box = frame.current;
      if (!path || !box) return;
      const total = path.getTotalLength();
      const at = path.getPointAtLength(v * total);
      const ahead = path.getPointAtLength(Math.min(total, v * total + 2));
      const { width, height } = box.getBoundingClientRect();
      const dx = ((ahead.x - at.x) / W) * width;
      const dy = ((ahead.y - at.y) / H) * height;
      left.set(pct(at.x, W));
      top.set(pct(at.y, H));
      if (dx || dy) rot.set((Math.atan2(dy, dx) * 180) / Math.PI);
    },
    [left, top, rot]
  );

  useMotionValueEvent(flight, "change", place);
  useEffect(() => {
    place(0);
  }, [place]);

  return (
    <section className="bg-tint-page px-6 py-4">
      <div ref={track} className="relative mx-auto h-[260vh] max-w-[1200px]">
        <div className="sticky top-24">
          <div
            ref={frame}
            className="relative h-[min(76vh,640px)] overflow-hidden rounded-3xl bg-tint-gold"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.16)_1.3px,transparent_1.4px)] bg-[size:24px_24px]" />

            <motion.div
              style={{ opacity: introOpacity }}
              className="absolute left-6 top-6 z-10 md:left-12 md:top-10"
            >
              <p className="text-[13px] font-medium text-brand-600">
                Our location
              </p>
              <p className="mt-2 text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink">
                Based in <span className="font-serif italic">Abuja</span>,
                Nigeria
              </p>
            </motion.div>

            <svg
              className="absolute inset-0 h-full w-full"
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d={PATH}
                fill="none"
                stroke="rgba(0,0,0,0.28)"
                strokeWidth="2"
                strokeDasharray="3 12"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path ref={measure} d={PATH} fill="none" stroke="none" />
              <motion.path
                d={PATH}
                fill="none"
                stroke="#FE6601"
                strokeWidth="3.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength: flight }}
              />
            </svg>

            <div
              className="absolute flex -translate-x-1/2 -translate-y-[7px] flex-col items-center gap-2"
              style={{ left: pct(START.x, W), top: pct(START.y, H) }}
            >
              <span className="block h-3.5 w-3.5 rounded-full bg-ink ring-4 ring-white" />
              <span className="whitespace-nowrap text-xs font-semibold text-ink">
                Your ambition
              </span>
            </div>

            <div
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={PIN}
            >
              <span className="absolute inset-0 -m-3 animate-ping rounded-full bg-brand/40" />
              <span className="relative block h-5 w-5 rounded-full bg-brand ring-4 ring-white" />
              <span className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
                Abuja
              </span>
            </div>

            <motion.div
              className="pointer-events-none absolute z-10 text-ink"
              style={{
                left,
                top,
                rotate: rot,
                x: "-50%",
                y: "-50%",
                opacity: planeOpacity,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-9 w-9 drop-shadow-[0_6px_10px_rgba(0,0,0,0.3)]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  transform="rotate(90 12 12)"
                  d="M12 2.5c.9 0 1.5.8 1.5 1.8V9l7.8 4.4v2l-7.8-2.2v4.1l2.2 1.7v1.6L12 19.8l-3.7 1.1v-1.6l2.2-1.7v-4.1l-7.8 2.2v-2L10.5 9V4.3c0-1 .6-1.8 1.5-1.8z"
                />
              </svg>
            </motion.div>

            <motion.div
              className="absolute inset-0 z-20"
              style={{ clipPath: clip }}
            >
              <motion.div
                className="absolute inset-0"
                style={{ scale: photoScale }}
              >
                <GatePhoto className="h-full w-full" />
              </motion.div>
              <motion.div
                className="absolute inset-0"
                style={{ opacity: captionOpacity, y: captionY }}
              >
                <Caption />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function FlightToAbuja() {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <section className="bg-tint-page px-6 py-4">
        <div className="relative mx-auto aspect-[16/9] max-w-[1200px] overflow-hidden rounded-3xl">
          <GatePhoto className="absolute inset-0 h-full w-full" />
          <Caption />
        </div>
      </section>
    );
  }

  return <Flight />;
}