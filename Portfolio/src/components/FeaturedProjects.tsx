import { SectionHeading } from "./ui/SectionHeading";
import { ProjectCard } from "./ui/ProjectCard";
import { featuredProjects } from "../data/projects";

export function FeaturedProjects() {
  return (
    <section id="featured-work" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          index="06"
          slug="featured_work"
          title="Featured Work"
          subtitle="The strongest examples of what I build."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
