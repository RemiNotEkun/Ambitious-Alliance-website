"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { projects } from "@/data/projects";

function gearPath(teeth: number, rOuter: number, rInner: number, rHole: number) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const corners: [number, number][] = [
      [rInner, a - step * 0.28],
      [rOuter, a - step * 0.16],
      [rOuter, a + step * 0.16],
      [rInner, a + step * 0.28],
    ];
    corners.forEach(([r, ang]) =>
      pts.push(`${(Math.cos(ang) * r).toFixed(2)} ${(Math.sin(ang) * r).toFixed(2)}`)
    );
  }
  const outline = `M${pts.join("L")}Z`;
  const hole = `M${rHole} 0A${rHole} ${rHole} 0 1 0 ${-rHole} 0A${rHole} ${rHole} 0 1 0 ${rHole} 0Z`;
  return outline + hole;
}

const bigGear = gearPath(10, 46, 36, 15);
const smallGear = gearPath(8, 46, 36, 16);

function Gear({
  path,
  className,
  duration,
  reverse,
  still,
}: {
  path: string;
  className: string;
  duration: number;
  reverse?: boolean;
  still: boolean;
}) {
  return (
    <motion.svg
      viewBox="-50 -50 100 100"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      animate={still ? undefined : { rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      <path d={path} fillRule="evenodd" />
    </motion.svg>
  );
}

function Float({
  children,
  delay = 0,
  amplitude = 8,
  still,
}: {
  children: React.ReactNode;
  delay?: number;
  amplitude?: number;
  still: boolean;
}) {
  return (
    <motion.div
      animate={still ? undefined : { y: [0, -amplitude, 0] }}
      transition={{ duration: 6, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function HeroVisual() {
  const still = !!useReducedMotion();
  const shots = projects.filter((p) => p.image).slice(0, 4);
  const [index, setIndex] = useState(0);
  const current = shots[index];

  useEffect(() => {
    if (still || shots.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % shots.length), 3600);
    return () => clearInterval(id);
  }, [still, shots.length]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 16 });
  const sy = useSpring(my, { stiffness: 70, damping: 16 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-20, -8]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [9, 1]);
  const aX = useTransform(sx, [-0.5, 0.5], [-22, 22]);
  const aY = useTransform(sy, [-0.5, 0.5], [-14, 14]);
  const bX = useTransform(sx, [-0.5, 0.5], [26, -26]);
  const bY = useTransform(sy, [-0.5, 0.5], [16, -16]);
  const cX = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const cY = useTransform(sy, [-0.5, 0.5], [-8, 8]);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (still) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto aspect-[5/4.7] w-full max-w-[560px] select-none"
    >
      {/* backdrop */}
      <div className="absolute inset-x-0 bottom-0 top-[9%] rounded-[2.5rem] bg-tint-gold" />
      <div className="absolute -right-[2%] bottom-[8%] aspect-square w-[28%] rounded-full bg-brand" />

      {/* gears from the logo */}
      <Gear
        path={bigGear}
        duration={28}
        still={still}
        className="absolute -left-[4%] top-[3%] z-0 h-[22%] w-auto text-gold"
      />
      <Gear
        path={smallGear}
        duration={20}
        reverse
        still={still}
        className="absolute left-[16%] -top-[2%] z-0 h-[11%] w-auto text-gold/60"
      />

      {/* floor shadow */}
      <div className="absolute inset-x-[14%] top-[77%] z-0 h-6 rounded-[100%] bg-black/15 blur-xl" />

      {/* laptop */}
      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 1300 }}
        className="absolute inset-x-[9%] top-[22%] z-10"
      >
        <div className="rounded-t-[14px] bg-ink p-[2.4%] shadow-[0_30px_60px_rgba(0,0,0,0.25)]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-ink">
            {current ? (
              <AnimatePresence>
                <motion.img
                  key={current.slug}
                  src={current.image}
                  alt={`${current.name} website`}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9 }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </AnimatePresence>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/logo-light.png"
                alt=""
                className="absolute inset-0 m-auto h-1/3 w-auto"
              />
            )}
          </div>
        </div>
        <div className="relative -mx-[4%] h-3 rounded-b-2xl bg-gradient-to-b from-[#dcdcdc] to-[#b5b5b5]">
          <span className="absolute left-1/2 top-0 h-1 w-1/5 -translate-x-1/2 rounded-b-md bg-black/20" />
        </div>
      </motion.div>

      {/* floating cards */}
      <motion.div
        style={{ x: aX, y: aY }}
        className="absolute -left-[3%] top-[54%] z-20"
      >
        <Float delay={0.4} amplitude={9} still={still}>
          <div className="rounded-2xl bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.14)] ring-1 ring-black/5">
            <div className="flex items-center">
              <span className="h-6 w-6 rounded-full bg-brand" />
              <span className="-ml-2 h-6 w-6 rounded-full bg-gold ring-2 ring-white" />
              <span className="-ml-2 h-6 w-6 rounded-full bg-ink ring-2 ring-white" />
            </div>
            <p className="mt-3 text-xs font-semibold text-ink">Brand identity</p>
            <p className="text-[11px] text-ink/50">Orange · Gold · Black</p>
          </div>
        </Float>
      </motion.div>

      <motion.div
        style={{ x: bX, y: bY }}
        className="absolute -right-[4%] top-[30%] z-20 hidden sm:block"
      >
        <Float delay={1.2} amplitude={7} still={still}>
          <div className="rounded-2xl bg-ink p-4 font-mono text-[11px] leading-[1.7] text-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <p>
              <span className="text-gold">const</span> idea ={" "}
              <span className="text-brand">&quot;ambitious&quot;</span>;
            </p>
            <p>ship(idea);</p>
            <p className="text-white/40">{"// live in production"}</p>
          </div>
        </Float>
      </motion.div>

      <motion.div
        style={{ x: cX, y: cY }}
        className="absolute bottom-[2%] left-[10%] z-20"
      >
        <Float delay={0.8} amplitude={6} still={still}>
          <div className="flex items-center gap-2.5 rounded-full bg-white py-2.5 pl-4 pr-5 text-[13px] font-medium text-ink shadow-[0_16px_40px_rgba(0,0,0,0.14)] ring-1 ring-black/5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
            </span>
            {current ? `${current.shortName} · live` : "Live project"}
          </div>
        </Float>
      </motion.div>
    </div>
  );
}