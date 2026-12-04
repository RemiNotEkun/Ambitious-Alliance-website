"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";

const tabs = ["All", "Design & Development", "Development", "Design & Branding"];
const labelOf = (type: string) => type.replace("Website ", "");

export default function WorkSection() {
  const [active, setActive] = useState(tabs[0]);

  const visible = projects
    .filter((p) => active === "All" || labelOf(p.type) === active)
    .slice(0, 4);

  return (
    <section id="work" className="bg-tint-page px-6 pb-10">
      <div className="mx-auto max-w-[1200px] rounded-3xl bg-white px-6 py-16 md:px-16 md:py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-medium text-brand-600">Our Work</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
            Selected <span className="font-serif italic">work</span>
          </h2>
          <p className="mt-5 text-[16px] leading-[1.75] text-ink/65">
            From corporate websites to emerging digital platforms, our work
            reflects the different ambitions of the businesses and
            organisations we serve. Explore selected projects and the ideas
            behind them.
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActive(tab)}
              className={`relative pb-1.5 text-sm font-medium transition-colors ${
                active === tab ? "text-brand-600" : "text-ink/70 hover:text-ink"
              }`}
            >
              {tab}
              {active === tab && (
                <motion.span
                  layoutId="work-tab"
                  className="absolute inset-x-0 -bottom-px h-px bg-brand-600"
                />
              )}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.article
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={`/our-work#${p.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden rounded-3xl">
                    <div className="h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                      <ProjectVisual project={p} />
                    </div>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink/55">
                    {p.type}
                    {p.url ? ` · ${p.url}` : ""}
                  </p>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-14 text-center">
          <Link
            href="/our-work"
            className="rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-brand-600"
          >
            View Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}