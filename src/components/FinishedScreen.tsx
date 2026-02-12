"use client";

import { motion } from "framer-motion";
import { type Role } from "@/types";
import { Button } from "@/components/ui/Button";
import { profileInfo } from "@/data/roles";
import { cn } from "@/lib/utils";

interface FinishedScreenProps {
  matchedRoles: Role[];
  onReset: () => void;
}

export function FinishedScreen({ matchedRoles, onReset }: FinishedScreenProps) {
  const hasMatches = matchedRoles.length > 0;

  const allRoles = matchedRoles.map((r) => r.title).join(", ");
  const subject = encodeURIComponent(
    `Hey Pratita! I matched with your profiles`
  );
  const body = encodeURIComponent(
    `Hi Pratita,\n\nI swiped through your portfolio and I'm interested in: ${allRoles}.\n\nLet's connect!\n`
  );
  const mailtoLink = `mailto:${profileInfo.email}?subject=${subject}&body=${body}`;

  return (
    <motion.div
      className="flex h-[480px] w-[340px] flex-col items-center justify-center rounded-3xl bg-card p-8 text-center card-shadow sm:h-[520px] sm:w-[380px]"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {hasMatches ? (
        <>
          <span className="mb-4 text-5xl">🎉</span>
          <h2 className="mb-2 text-2xl font-bold">
            {matchedRoles.length} Match{matchedRoles.length > 1 ? "es" : ""}!
          </h2>
          <p className="mb-6 text-sm text-muted">
            You matched with {profileInfo.name} as:
          </p>
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {matchedRoles.map((role) => (
              <span
                key={role.id}
                className={cn(
                  "rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold text-white",
                  role.gradient
                )}
              >
                {role.emoji} {role.title}
              </span>
            ))}
          </div>
          <div className="flex w-full flex-col gap-3">
            <a
              href={mailtoLink}
              className="inline-flex w-full items-center justify-center rounded-xl bg-accent px-6 py-3 text-base font-medium text-white transition-colors hover:bg-accent-light focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              Send a Message
            </a>
            <Button variant="secondary" onClick={onReset} className="w-full">
              Start Over
            </Button>
          </div>
        </>
      ) : (
        <>
          <span className="mb-4 text-5xl">😅</span>
          <h2 className="mb-2 text-2xl font-bold">No Matches</h2>
          <p className="mb-6 text-sm text-muted">
            Maybe give it another try? I promise I&apos;m worth it!
          </p>
          <Button onClick={onReset} size="lg" className="w-full">
            Try Again
          </Button>
        </>
      )}
    </motion.div>
  );
}
