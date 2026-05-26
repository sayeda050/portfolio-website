import { Project } from "@/types";

interface Props {
  project: Project;
}

export default function ProjectCard({
  project,
}: Props) {
  return (
    <article className="rounded-3xl border border-[var(--border)] p-8 transition-transform hover:-translate-y-1">
      <div className="space-y-5">
        <div className="h-56 rounded-2xl bg-slate-200 dark:bg-slate-800" />

        <div className="space-y-3">
          <h3 className="text-2xl font-semibold">
            {project.title}
          </h3>

          <p className="text-[var(--muted)]">
            {project.description}
          </p>

          <p className="text-sm text-[var(--muted)]">
            <span className="font-medium text-[var(--foreground)]">
              Role:
            </span>{" "}
            {project.role}
          </p>

          <p className="text-sm text-[var(--muted)]">
            <span className="font-medium text-[var(--foreground)]">
              Impact:
            </span>{" "}
            {project.impact}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[var(--border)] px-3 py-1 text-xs"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex gap-4 pt-2">
          <a
            href={project.github}
            target="_blank"
            className="text-sm font-medium underline"
          >
            GitHub
          </a>

          <a
            href={project.demo}
            className="text-sm font-medium underline"
          >
            Live Demo
          </a>
        </div>
      </div>
    </article>
  );
}