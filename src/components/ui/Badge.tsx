"use client";

import { cn } from "@/lib/utils";
import { type Skill } from "@/types";

interface BadgeProps {
  skill: Skill;
}

const categoryColors: Record<Skill["category"], string> = {
  language: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  database: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  messaging: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  tool: "bg-orange-500/20 text-orange-300 border-orange-500/30",
};

export function Badge({ skill }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        categoryColors[skill.category]
      )}
    >
      <span className="font-mono text-[10px] opacity-70">{skill.icon}</span>
      {skill.name}
    </span>
  );
}
