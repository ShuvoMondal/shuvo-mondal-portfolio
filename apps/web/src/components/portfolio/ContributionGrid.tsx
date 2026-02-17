"use client";

import { useMemo } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TerminalBlock } from "@/components/ui/TerminalBlock";
import {
  generateContributionData,
  months,
  personalInfo,
} from "@/data/portfolio";

export function ContributionGrid() {
  const contributions = useMemo(() => generateContributionData(), []);

  return (
    <section className="w-full border-terminal-border border-t py-20">
      <div className="mb-12 flex flex-col">
        <SectionHeader index="03" title="METRICS:TEAM_CONTRIBUTIONS" />
        <div className="flex flex-col items-start gap-4 md:flex-row md:justify-between">
          <h4 className="font-bold text-2xl uppercase underline">
            COMMIT_HISTORY
          </h4>
          <TerminalBlock className="p-2!">
            <div className="font-black text-2xl text-terminal-primary leading-none">
              {personalInfo.yearStats.totalCommits.toLocaleString()}
            </div>
            <div className="text-[8px] uppercase tracking-widest opacity-60">
              PULL_REQUESTS_&_COMMITS_Y{personalInfo.yearStats.year}
            </div>
          </TerminalBlock>
        </div>
      </div>

      <TerminalBlock className="overflow-x-auto">
        <div className="min-w-[700px]">
          <div className="mb-3 flex justify-between px-1 font-medium text-[10px] opacity-40">
            {months.map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>

          <div className="contribution-grid mb-4">
            {contributions.map((color, index) => (
              <div className={`contribution-square ${color}`} key={index} />
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] opacity-60">
            <p>ACTIVITY_FEED: SYNCING TEAM_REPO_V4...</p>
            <div className="flex items-center gap-1.5">
              <span>MIN</span>
              <div className="flex gap-[2px]">
                <div className="h-2 w-2 bg-terminal-dim/30" />
                <div className="h-2 w-2 bg-terminal-primary/20" />
                <div className="h-2 w-2 bg-terminal-primary/50" />
                <div className="h-2 w-2 bg-terminal-primary" />
              </div>
              <span>MAX</span>
            </div>
          </div>
        </div>
      </TerminalBlock>
    </section>
  );
}
