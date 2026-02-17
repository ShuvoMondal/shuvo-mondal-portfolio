import { TerminalBlock } from "@/components/ui/TerminalBlock";
import { personalInfo, socialLinks } from "@/data/portfolio";

export function Footer() {
  return (
    <footer
      className="w-full border-terminal-border border-t pt-32 pb-16"
      id="contact"
    >
      <div className="mb-24 flex flex-col items-center text-center">
        <h2 className="mb-8 font-black text-5xl uppercase leading-none tracking-tighter md:text-8xl">
          LET&apos;S{" "}
          <span className="bg-terminal-alert px-4 text-terminal-bg">
            COLLAB_
          </span>
        </h2>
        <TerminalBlock className="max-w-lg opacity-80">
          <p className="text-sm">
            CURRENT_STATUS: [{personalInfo.currentStatus}] <br />
            PRIMARY_FOCUS: [{personalInfo.primaryFocus}]
          </p>
        </TerminalBlock>
      </div>

      <div className="mb-20 flex flex-col items-start gap-12 border-terminal-border border-y py-12 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          <div className="font-bold text-[10px] uppercase opacity-40">
            STDOUT: RECRUITER_CONTACT
          </div>
          <a
            className="px-2 font-bold text-2xl underline decoration-terminal-primary/30 transition-all hover:bg-terminal-primary hover:text-terminal-bg md:text-4xl"
            href={`mailto:${personalInfo.email}`}
          >
            {personalInfo.email}
          </a>
          <span className="mt-1 font-bold text-[10px] text-terminal-alert uppercase tracking-[0.2em]">
            PROTOCOL: DIRECT_LINE_OPEN
          </span>
        </div>

        <div className="flex flex-wrap gap-4 md:gap-8">
          <a
            className="px-2 py-1 font-bold text-xs uppercase hover:bg-terminal-primary hover:text-terminal-bg"
            href={socialLinks.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            LINKEDIN
          </a>
          <a
            className="px-2 py-1 font-bold text-xs uppercase hover:bg-terminal-primary hover:text-terminal-bg"
            href={socialLinks.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            GITHUB
          </a>
          <a
            className="px-2 py-1 font-bold text-xs uppercase hover:bg-terminal-primary hover:text-terminal-bg"
            href={socialLinks.portfolio}
          >
            PORTFOLIO
          </a>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 text-[10px] opacity-60 md:flex-row md:justify-between">
        <p className="font-medium uppercase tracking-widest">
          © 2025 {"//"} {personalInfo.name} {"//"} SENIOR_BACKEND_RESOURCES
        </p>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 border border-terminal-border px-4 py-1">
            RELIABILITY_SCORE:{" "}
            <span className="font-bold text-terminal-primary">
              {personalInfo.reliabilityScore}
            </span>
          </div>
          <p className="font-medium uppercase tracking-widest">
            POWERED_BY:{" "}
            <span className="font-bold text-terminal-alert">
              COLLABORATIVE_ENGINEERING
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
