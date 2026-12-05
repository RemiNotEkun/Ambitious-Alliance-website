"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";

const tones = {
  orange: { bg: "bg-brand", tile: "bg-brand/20" },
  black: { bg: "bg-ink", tile: "bg-ink/10" },
  gold: { bg: "bg-gold", tile: "bg-gold/25" },
  cream: { bg: "bg-tint-orange", tile: "bg-brand/15" },
} as const;

export default function ProjectVisual({ project }: { project: Project }) {
  const tone = tones[project.tone];
  const [src, setSrc] = useState(project.fullImage ?? project.image);

  return (
    <div className={`relative h-full w-full overflow-hidden ${tone.bg}`}>
      <div className="absolute inset-x-[8%] bottom-0 top-[16%] flex flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_24px_60px_rgba(0,0,0,0.28)] ring-1 ring-black/5">
        <div className="flex shrink-0 items-center gap-1.5 border-b border-black/5 px-3.5 py-2.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-ink/15" />
          ))}
          <span className="ml-2 truncate rounded-full bg-black/[0.04] px-3 py-0.5 text-[10px] text-ink/50">
            {project.url ?? project.name}
          </span>
        </div>

        <div className="relative min-h-0 flex-1">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={`${project.name} website`}
              onError={() => {
                if (src !== project.image) setSrc(project.image);
              }}
              className="absolute inset-0 h-full w-full object-cover object-top transition-[object-position] duration-500 ease-in-out group-hover:object-bottom group-hover:duration-[8000ms]"
            />
          ) : (
            <div className="space-y-3 p-4">
              <div className="h-3 w-2/5 rounded-full bg-ink/10" />
              <div className="h-2 w-4/5 rounded-full bg-ink/10" />
              <div className="h-2 w-3/5 rounded-full bg-ink/10" />
              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className={`h-20 rounded-lg ${tone.tile}`} />
                <div className={`h-20 rounded-lg ${tone.tile}`} />
                <div className={`h-20 rounded-lg ${tone.tile}`} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}