interface SectionHeaderProps {
  id?: string;
  index: string;
  title: string;
}

export function SectionHeader({ title, index, id }: SectionHeaderProps) {
  return (
    <h3
      className="mb-12 flex items-center gap-2 font-bold text-xs uppercase tracking-[0.2em] opacity-60"
      id={id}
    >
      <span className="h-2 w-2 bg-terminal-primary" />
      {index}_{title}
    </h3>
  );
}
