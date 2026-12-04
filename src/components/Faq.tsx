"use client";
import Frame from "./Frame";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { faqs } from "@/data/faqs";
import Reveal from "./Reveal";

export default function Faq({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(0);
  const items = limit ? faqs.slice(0, limit) : faqs;

  return (
        <section id="faq" className="bg-tint-page px-6 pb-10 pt-4">
      <Frame className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="text-[13px] font-medium text-brand-600">FAQ</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
            Frequently asked <span className="font-serif italic">questions</span>
          </h2>
          <p className="mt-5 max-w-sm text-[16px] leading-[1.75] text-ink/65">
            Can&apos;t find your answer here? Send us a message and we&apos;ll
            get back to you.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-brand-600"
          >
            Get in touch
          </Link>
        </Reveal>

        <div className="space-y-3">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className="rounded-2xl bg-white">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="text-[15px] font-medium text-ink">
                      {i + 1}. {f.q}
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      className={`h-4 w-4 shrink-0 text-ink/60 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-[14.5px] leading-[1.75] text-ink/65">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Frame>
    </section>
  );
}