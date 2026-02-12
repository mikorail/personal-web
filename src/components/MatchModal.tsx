"use client";

import { motion, AnimatePresence } from "framer-motion";
import { type Role } from "@/types";
import { Button } from "@/components/ui/Button";
import { profileInfo } from "@/data/roles";
import { cn } from "@/lib/utils";

interface MatchModalProps {
  role: Role | null;
  onClose: () => void;
}

export function MatchModal({ role, onClose }: MatchModalProps) {
  if (!role) return null;

  const subject = encodeURIComponent(
    `Hey Pratita! I'm interested in your ${role.title} profile`
  );
  const body = encodeURIComponent(
    `Hi Pratita,\n\nI came across your portfolio and I'm interested in discussing a ${role.title} opportunity with you.\n\nLooking forward to connecting!\n`
  );
  const mailtoLink = `mailto:${profileInfo.email}?subject=${subject}&body=${body}`;

  return (
    <AnimatePresence>
      {role && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="match-pulse mx-4 w-full max-w-sm rounded-3xl bg-card p-8 text-center card-shadow"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <div
              className={cn(
                "mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br text-4xl",
                role.gradient
              )}
            >
              {role.emoji}
            </div>

            <h2 className="mb-1 bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-3xl font-black text-transparent">
              It&apos;s a Match!
            </h2>
            <p className="mb-6 text-sm text-muted">
              You matched with{" "}
              <span className="font-semibold text-foreground">
                {profileInfo.name}
              </span>{" "}
              as a <span className="font-semibold text-foreground">{role.title}</span>
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={mailtoLink}
                className="inline-flex w-full items-center justify-center rounded-xl bg-accent px-6 py-3 text-base font-medium text-white transition-colors hover:bg-accent-light focus:outline-none focus:ring-2 focus:ring-accent/50"
              >
                Send a Message
              </a>
              <Button variant="secondary" size="lg" onClick={onClose} className="w-full">
                Keep Swiping
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
