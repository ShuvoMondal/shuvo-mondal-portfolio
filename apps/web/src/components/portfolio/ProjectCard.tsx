import { TerminalBlock } from "@/components/ui/TerminalBlock";

interface Badge {
  label: string;
  variant: "alert" | "primary";
}

interface ProjectCardProps {
  badges: Badge[];
  description: string;
  icon: string;
  tags: string;
  title: string;
  type: string;
}

export function ProjectCard({
  icon,
  type,
  title,
  description,
  badges,
  tags,
}: ProjectCardProps) {
  return (
    <TerminalBlock className="group cursor-pointer transition-all hover:border-terminal-primary">
      <div className="mb-4 flex items-start justify-between">
        <span className="material-symbols-outlined text-terminal-primary">
          {icon}
        </span>
        <span className="text-[10px] opacity-40">[{type}]</span>
      </div>

      <h4 className="mb-2 inline-block px-1 font-bold text-lg group-hover:bg-terminal-primary group-hover:text-terminal-bg">
        {title}
      </h4>

      <p className="mb-4 text-xs leading-relaxed opacity-70">{description}</p>

      <div className="mb-4 flex flex-wrap gap-2">
        {badges.map((badge) => (
          <span
            className={`border px-1 text-[10px] font-bold ${
              badge.variant === "alert"
                ? "border-terminal-alert text-terminal-alert"
                : "border-terminal-primary text-terminal-primary"
            }`}
            key={badge.label}
          >
            {badge.label}
          </span>
        ))}
      </div>

      <div className="font-mono text-[10px] opacity-40">TAGS: {tags}</div>
    </TerminalBlock>
  );
}
