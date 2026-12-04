import type { Project } from "@/data/projects";

const tones = {
  orange: { bg: "bg-brand", tile: "bg-brand/20" },
  black: { bg: "bg-ink", tile: "bg-ink/10" },
  gold: { bg: "bg-gold", tile: "bg-gold/25" },
  cream: { bg: "bg-tint-orange", tile: "bg-brand/15" },
} as const;

export default function ProjectVisual({ project }: { project: Project }) {
  const tone = tones[project.tone];

  return (
    <div className={`relative h-full w-full overflow-hidden ${tone.bg}`}>
      <div className="absolute left-1/2 top-[16%] w-[84%] -translate-x-1/2 overflow-hidden rounded-t-2xl bg-white shadow-[0_24px_60px_rgba(0,0,0,0.28)] ring-1 ring-black/5">
        <div className="flex items-center gap-1.5 border-b border-black/5 px-3.5 py-2.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-ink/15" />
          ))}
          <span className="ml-2 truncate rounded-full bg-black/[0.04] px-3 py-0.5 text-[10px] text-ink/50">
            {project.url ?? project.name}
          </span>
        </div>

        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={`${project.name} website`}
            className="block w-full object-cover"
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
  );
}