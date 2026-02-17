import { techStack } from "@/data/portfolio";

export function TechStack() {
  return (
    <div className="mt-4 flex flex-col gap-4">
      <h3 className="w-fit border-terminal-border border-b font-bold text-terminal-primary/60 text-xs uppercase tracking-widest">
        TECHNICAL_EXPERTISE
      </h3>
      <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
        {techStack.map((tech) => (
          <span className="before:mr-2 before:content-['+']" key={tech}>
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
