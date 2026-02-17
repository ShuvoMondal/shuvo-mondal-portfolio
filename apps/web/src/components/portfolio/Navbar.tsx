"use client";

import { personalInfo } from "@/data/portfolio";

export function Navbar() {
  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="flex w-full items-center justify-between border-terminal-border border-b py-10">
      <div className="font-bold text-terminal-primary text-xl tracking-tighter">
        [{personalInfo.version}]
      </div>
      <div className="flex gap-8 font-medium text-sm">
        <a
          className="px-2 transition-all hover:bg-terminal-primary hover:text-terminal-bg"
          href="#experience"
          onClick={(e) => handleScroll(e, "#experience")}
        >
          ./EXPERIENCE
        </a>
        <a
          className="px-2 transition-all hover:bg-terminal-primary hover:text-terminal-bg"
          href="#projects"
          onClick={(e) => handleScroll(e, "#projects")}
        >
          ./PROJECTS
        </a>
        <a
          className="px-2 transition-all hover:bg-terminal-primary hover:text-terminal-bg"
          href="#contact"
          onClick={(e) => handleScroll(e, "#contact")}
        >
          ./CONNECT
        </a>
      </div>
    </nav>
  );
}
