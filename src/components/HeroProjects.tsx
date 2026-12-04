"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectVisual from "./ProjectVisual";

const shown = projects.slice(0, 4);

export default function HeroProjects() {
  return (
    <div className="bg-[linear-gradient(to_bottom,theme(colors.white)_50%,theme(colors.tint.page)_50%)]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="group/row flex h-[320px] gap-4 overflow-x-auto md:h-[380px] md:overflow-visible">
          {shown.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.5 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative w-[78%] shrink-0 md:w-auto md:shrink md:transition-[flex-grow] md:duration-700 md:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                i === 0
                  ? "md:flex-[2.4] md:group-hover/row:flex-1 md:hover:!flex-[2.4]"
                  : "md:flex-1 md:hover:!flex-[2.4]"
              }`}
            >
              <Link
                href="/our-work"
                className="group relative block h-full overflow-hidden rounded-3xl"
              >
                <ProjectVisual project={project} />

                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-5 pb-6 pt-20 text-center text-white transition-opacity duration-300 ${
                    i === 0 ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <p className="text-[15px] font-medium leading-snug">
                    {project.name}.{" "}
                    <span className="opacity-80">{project.type}</span>
                  </p>
                  {i === 0 && (
                    <span className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink">
                      View project
                    </span>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}