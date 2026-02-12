"use client";

import { motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import { type Role, type SwipeDirection } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface SwipeCardProps {
  role: Role;
  onSwipe: (direction: SwipeDirection) => void;
  isTop: boolean;
}

const SWIPE_THRESHOLD = 100;

export function SwipeCard({ role, onSwipe, isTop }: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x > SWIPE_THRESHOLD) {
      onSwipe("right");
    } else if (info.offset.x < -SWIPE_THRESHOLD) {
      onSwipe("left");
    }
  }

  return (
    <motion.div
      className={cn(
        "absolute inset-0 flex items-center justify-center",
        isTop ? "z-10 cursor-grab active:cursor-grabbing" : "z-0"
      )}
      style={{ x, rotate }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      initial={isTop ? { scale: 1 } : { scale: 0.95 }}
      animate={isTop ? { scale: 1 } : { scale: 0.95 }}
      exit={{
        x: x.get() > 0 ? 300 : -300,
        opacity: 0,
        transition: { duration: 0.3 },
      }}
    >
      <div
        className={cn(
          "card-shadow relative h-[480px] w-[340px] overflow-hidden rounded-3xl bg-card sm:h-[520px] sm:w-[380px]"
        )}
      >
        {/* Gradient header */}
        <div
          className={cn(
            "flex h-32 items-end bg-gradient-to-br p-6",
            role.gradient
          )}
        >
          <div>
            <span className="text-3xl">{role.emoji}</span>
            <h2 className="mt-1 text-2xl font-bold text-white">{role.title}</h2>
            <p className="text-sm text-white/80">{role.tagline}</p>
          </div>
        </div>

        {/* Card body */}
        <div className="flex flex-col gap-5 p-6">
          <p className="text-sm leading-relaxed text-muted">{role.description}</p>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {role.skills.map((skill) => (
                <Badge key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        </div>

        {/* Swipe overlays */}
        {isTop && (
          <>
            <motion.div
              className="absolute inset-0 flex items-center justify-center rounded-3xl border-4 border-match-green bg-match-green/10"
              style={{ opacity: likeOpacity }}
            >
              <span className="rotate-[-15deg] rounded-lg border-4 border-match-green px-4 py-2 text-3xl font-black uppercase text-match-green">
                Match!
              </span>
            </motion.div>
            <motion.div
              className="absolute inset-0 flex items-center justify-center rounded-3xl border-4 border-skip-red bg-skip-red/10"
              style={{ opacity: nopeOpacity }}
            >
              <span className="rotate-[15deg] rounded-lg border-4 border-skip-red px-4 py-2 text-3xl font-black uppercase text-skip-red">
                Skip
              </span>
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
}
