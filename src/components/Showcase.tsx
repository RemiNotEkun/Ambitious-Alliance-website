import ProjectVisual from "./ProjectVisual";
import type { Project } from "@/data/projects";

type ShowcaseProps = {
  project: Project;
  index: number;
  cta?: { label: string; href: string };
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export default function Showcase({ project, index, cta }: ShowcaseProps) {
  const href =
    cta?.href ?? (project.url ? `https://${project.url}` : undefined);
  const label = cta?.label ?? `Visit ${project.url}`;
  const flip = index % 2 === 1;

  const visual = (
    <div className="h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
      <ProjectVisual project={project} />
    </div>
  );
  const frame = `group block aspect-[4/3] overflow-hidden rounded-2xl ${
    flip ? "lg:order-2" : ""
  }`;

  return (
    <article
      id={project.slug}
      className="grid scroll-mt-32 items-center gap-8 rounded-3xl bg-white p-5 md:p-8 lg:grid-cols-2 lg:gap-14"
    >
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name}`}
          className={frame}
        >
          {visual}
        </a>
      ) : (
        <div className={frame}>{visual}</div>
      )}

      <div className="px-2 pb-2 lg:px-6">
        <p className="flex items-center gap-3 text-[13px] font-medium text-brand-600">
          <span className="font-serif text-2xl italic leading-none text-brand">
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.type}
        </p>
        <h2 className="mt-4 text-[clamp(1.6rem,3vw,2.2rem)] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
          {project.name}
        </h2>
        <p className="mt-5 text-[16px] leading-[1.8] text-ink/70">
          {project.summary}
        </p>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-brand-600"
          >
            {label}
            <Arrow />
          </a>
        )}
      </div>
    </article>
  );
}