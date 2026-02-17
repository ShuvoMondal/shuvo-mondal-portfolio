import { SectionHeader } from "@/components/ui/SectionHeader";
import { experiences } from "@/data/portfolio";
import { ExperienceCard } from "./ExperienceCard";

export function ExperienceSection() {
  return (
    <section
      className="w-full border-terminal-border border-t py-20"
      id="experience"
    >
      <SectionHeader index="01" title="LOG:WORK_HISTORY" />

      <div className="space-y-12">
        {experiences.map((exp) => (
          <ExperienceCard key={exp.company} {...exp} />
        ))}
      </div>
    </section>
  );
}
