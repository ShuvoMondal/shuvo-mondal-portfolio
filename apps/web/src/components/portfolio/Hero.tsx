import { TerminalBlock } from "@/components/ui/TerminalBlock";
import { personalInfo, socialLinks } from "@/data/portfolio";

export function Hero() {
  return (
    <header className="flex flex-col items-start gap-12 py-24">
      <div className="flex w-full flex-col gap-6">
        <div className="flex flex-col gap-1">
          <div className="text-xs opacity-60">SYSTEM_AUTH: SUCCESSFUL</div>
          <h1 className="mb-2 font-bold text-4xl uppercase tracking-tight md:text-5xl">
            &gt; USER:{" "}
            <span className="bg-terminal-primary px-2 text-terminal-bg">
              {personalInfo.name}
            </span>
            <span className="cursor-blink">_</span>
          </h1>
          <h2 className="text-terminal-primary/80 text-xl">
            ROLE: [{personalInfo.role}]
          </h2>
        </div>

        <TerminalBlock className="max-w-2xl">
          <p className="text-lg leading-relaxed opacity-90">
            {personalInfo.bio}
          </p>
        </TerminalBlock>

        <div className="mt-6 flex gap-4">
          <a
            className="flex items-center gap-3 border border-terminal-primary bg-terminal-primary px-6 py-2 font-bold text-sm text-terminal-bg uppercase transition-all hover:bg-terminal-bg hover:text-terminal-primary"
            href={socialLinks.resume}
          >
            <span className="material-symbols-outlined text-[18px]">
              terminal
            </span>
            <span>FETCH_RESUME.EXE</span>
          </a>
          <a
            className="flex h-10 w-10 items-center justify-center border border-terminal-primary text-terminal-primary transition-all hover:bg-terminal-primary hover:text-terminal-bg"
            href={socialLinks.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="sr-only">GitHub</span>
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
