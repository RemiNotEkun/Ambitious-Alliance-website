"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";
import Showcase from "./Showcase";

const labelOf = (type: string) => type.replace("Website ", "");
const tabs = ["All", ...Array.from(new Set(projects.map((p) => labelOf(p.type))))];

export default function WorkList() {
  const [active, setActive] = useState(tabs[0]);

  const visible = projects.filter(
    (p) => active === "All" || labelOf(p.type) === active
  );

  return (
    <section className="bg-tint-page px-6 pb-10 pt-4">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 flex flex-wrap justify-center gap-x-7 gap-y-3">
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
                  layoutId="worklist-tab"
                  className="absolute inset-x-0 -bottom-px h-px bg-brand-600"
                />
              )}
            </button>
          ))}
        </div>

        <motion.div layout className="space-y-4">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                viewport={{ once: true, margin: "0px 0px -80px 0px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <Showcase project={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}