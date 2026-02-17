import { SectionHeader } from "@/components/ui/SectionHeader";
import { TerminalBlock } from "@/components/ui/TerminalBlock";
import { projects } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <section
      className="w-full border-terminal-border border-t py-20"
      id="projects"
    >
      <SectionHeader index="02" title="REPOSITORY:PROJECTS" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}

        <TerminalBlock className="group flex cursor-pointer items-center justify-center border-terminal-primary/30 border-dashed hover:border-terminal-primary">
          <div className="text-center">
            <span className="material-symbols-outlined mb-2 text-3xl transition-transform group-hover:scale-110">
              folder_open
            </span>
            <div className="font-bold text-xs uppercase tracking-widest">
              ./VIEW_CONTRIBUTIONS
            </div>
          </div>
        </TerminalBlock>
      </div>
    </section>
  );
}
