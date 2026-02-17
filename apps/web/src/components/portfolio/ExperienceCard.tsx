import { TerminalBlock } from "@/components/ui/TerminalBlock";

interface Achievement {
  description: string;
  highlight?: string;
  tag: string;
}

interface ExperienceCardProps {
  achievements: Achievement[];
  company: string;
  period: string;
  role: string;
  tags: string[];
}

export function ExperienceCard({
  company,
  role,
  period,
  achievements,
  tags,
}: ExperienceCardProps) {
  const getTagColor = (tag: string) => {
    if (tag === "LEAD" || tag === "MENT") {
      return "text-terminal-alert";
    }
    return "opacity-40";
  };

  return (
    <TerminalBlock className="group">
      <div className="mb-4 flex flex-col border-terminal-dim border-b pb-2 md:flex-row md:justify-between">
        <div>
          <h4 className="font-bold text-xl uppercase tracking-tight">{role}</h4>
          <h5 className="text-terminal-primary/70">{company}</h5>
        </div>
        <span className="font-mono text-xs opacity-60 md:text-right">
          [ {period} ]
        </span>
      </div>

      <ul className="space-y-3 text-sm opacity-90">
        {achievements.map((achievement, index) => (
          <li className="flex gap-4" key={index}>
            <span className={`font-bold ${getTagColor(achievement.tag)}`}>
              [{achievement.tag}]
            </span>
            <span>
              {achievement.description
                .split(achievement.highlight || "")
                .map((part, i, arr) => (
                  <span key={i}>
                    {part}
                    {i < arr.length - 1 && achievement.highlight && (
                      <span
                        className={
                          getTagColor(achievement.tag).includes("alert")
                            ? "font-bold text-terminal-alert"
                            : "font-bold text-terminal-primary"
                        }
                      >
                        {achievement.highlight}
                      </span>
                    )}
                  </span>
                ))}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-2 text-[10px] opacity-50">
        {tags.map((tag) => (
          <span key={tag}>[{tag}]</span>
        ))}
      </div>
    </TerminalBlock>
  );
}
