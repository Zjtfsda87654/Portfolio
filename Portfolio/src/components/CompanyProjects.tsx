import { SectionHeading } from "./ui/SectionHeading";
import { ProjectCard } from "./ui/ProjectCard";
import { companyProjects } from "../data/projects";

export function CompanyProjects() {
  return (
    <section id="company-projects" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-line)] to-transparent" />
      <div className="container-page">
        <SectionHeading
          index="05"
          slug="company_projects"
          title="Company Projects"
          subtitle="Products and platforms developed as part of professional engineering teams."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {companyProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
