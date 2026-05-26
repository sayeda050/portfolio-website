import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/project";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="mb-12 space-y-4">
        <h2 className="text-3xl font-bold tracking-tight">
          Featured Projects
        </h2>

        <p className="max-w-3xl text-[var(--muted)]">
          Projects exploring research, accessibility,
          collaboration, and AI-driven problem solving.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}