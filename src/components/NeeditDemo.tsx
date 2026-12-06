"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

const STEP_MS = 4800;

const steps = [
  {
    title: "Post what you need",
    text: "Rather than searching through multiple listings, buyers describe what they are looking for.",
  },
  {
    title: "Sellers respond with offers",
    text: "Sellers who can help reply to the request with their offers.",
  },
  {
    title: "Compare, select and chat",
    text: "Buyers compare offers, select a seller and continue the conversation.",
  },
];

function Check() {
  return (
    <span className="grid h-6 w-6 place-items-center rounded-full bg-brand text-ink">
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m5 12 5 5 9-10" />
      </svg>
    </span>
  );
}

function Offer({
  name,
  delay,
  state,
}: {
  name: string;
  delay: number;
  state?: "chosen" | "dim";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 36 }}
      animate={{ opacity: state === "dim" ? 0.4 : 1, x: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center gap-3 rounded-xl border p-3.5 ${
        state === "chosen"
          ? "border-brand bg-tint-orange"
          : "border-ink/10 bg-white"
      }`}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-white">
        {name.slice(-1)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink">{name}</p>
        <div className="mt-1.5 h-1.5 w-24 rounded-full bg-ink/10" />
      </div>
      {state === "chosen" ? (
        <Check />
      ) : (
        <span className="text-[11px] text-ink/45">Offer</span>
      )}
    </motion.div>
  );
}

const label =
  "text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/45";

function Screen({ step }: { step: number }) {
  if (step === 0) {
    return (
      <>
        <p className={label}>What do you need?</p>
        <div className="mt-3 rounded-xl border border-ink/10 bg-tint-page p-4">
          <motion.p
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 1.8, delay: 0.3, ease: "linear" }}
            className="text-[15px] leading-relaxed text-ink"
          >
            A reliable laptop for design work, within my budget.
          </motion.p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ delay: 2.4, duration: 0.5 }}
          className="mt-5 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-ink"
        >
          Post request
        </motion.div>
      </>
    );
  }

  if (step === 1) {
    return (
      <>
        <div className="flex items-center justify-between">
          <p className={label}>Offers for your request</p>
          <span className="rounded-full bg-tint-orange px-2.5 py-1 text-[11px] font-semibold text-ink">
            3 new
          </span>
        </div>
        <div className="mt-4 space-y-3">
          <Offer name="Seller A" delay={0.2} />
          <Offer name="Seller B" delay={0.8} />
          <Offer name="Seller C" delay={1.4} />
        </div>
      </>
    );
  }

  return (
    <>
      <p className={label}>Choose a seller</p>
      <div className="mt-4 space-y-3">
        <Offer name="Seller A" delay={0} state="dim" />
        <Offer name="Seller B" delay={0} state="chosen" />
        <Offer name="Seller C" delay={0} state="dim" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        className="mt-5 inline-block rounded-2xl rounded-tl-sm bg-ink px-4 py-3 text-sm text-white"
      >
        Hello! Happy to help with your request.
      </motion.div>
      <p className="mt-2 text-[11px] text-ink/45">
        Conversation started with Seller B
      </p>
    </>
  );
}

export default function NeeditDemo() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const shown = reduced ? 2 : step;

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [step, paused, reduced]);

  return (
    <section className="bg-tint-page px-6 pb-10 pt-4">
      <div className="mx-auto grid max-w-[1200px] gap-12 rounded-3xl bg-white p-8 md:p-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="text-[13px] font-medium text-brand-600">
            How Needit works
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
            From a need to the{" "}
            <span className="font-serif italic">right offer</span>
          </h2>

          <ol className="mt-8 space-y-2">
            {steps.map((s, i) => {
              const active = shown === i;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => setStep(i)}
                    aria-current={active ? "step" : undefined}
                    className={`relative block w-full overflow-hidden rounded-2xl px-5 py-4 text-left transition-colors ${
                      active ? "bg-tint-page" : "hover:bg-tint-page/60"
                    }`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={`font-serif text-2xl italic leading-none transition-colors ${
                          active ? "text-brand" : "text-ink/25"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block text-[16px] font-semibold tracking-tight text-ink">
                          {s.title}
                        </span>
                        <span
                          className={`grid transition-all duration-300 ${
                            active
                              ? "mt-2 grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <span className="overflow-hidden text-[14.5px] leading-[1.7] text-ink/65">
                            {s.text}
                          </span>
                        </span>
                      </span>
                    </span>
                    {active && !reduced && (
                      <motion.span
                        key={`${step}-${paused}`}
                        className="absolute bottom-0 left-0 h-0.5 bg-brand"
                        initial={{ width: 0 }}
                        animate={{ width: paused ? 0 : "100%" }}
                        transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </Reveal>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="rounded-3xl bg-tint-gold p-6 md:p-10"
        >
          <div
            aria-hidden="true"
            className="mx-auto min-h-[360px] max-w-[420px] rounded-2xl bg-white p-5 shadow-[0_30px_70px_rgba(0,0,0,0.16)]"
          >
            <div className="mb-5 flex items-center gap-2.5 border-b border-ink/10 pb-4">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand text-xs font-bold text-ink">
                N
              </span>
              <span className="text-sm font-semibold text-ink">Needit</span>
              <span className="ml-auto text-[10px] uppercase tracking-[0.14em] text-ink/40">
                Illustrative
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={shown}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
              >
                <Screen step={shown} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}