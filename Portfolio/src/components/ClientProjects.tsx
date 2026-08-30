import { SectionHeading } from "./ui/SectionHeading";
import { ProjectCard } from "./ui/ProjectCard";
import { clientProjects } from "../data/projects";

export function ClientProjects() {
  return (
    <section id="client-projects" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          index="04"
          slug="client_projects"
          title="Client Projects"
          subtitle="Real-world projects built for clients."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {clientProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
