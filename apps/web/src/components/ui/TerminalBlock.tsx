import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TerminalBlockProps {
  children: ReactNode;
  className?: string;
}

export function TerminalBlock({ children, className }: TerminalBlockProps) {
  return <div className={cn("terminal-block", className)}>{children}</div>;
}
