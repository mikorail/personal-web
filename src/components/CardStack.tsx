"use client";

import { AnimatePresence } from "framer-motion";
import { type Role, type SwipeDirection } from "@/types";
import { SwipeCard } from "@/components/SwipeCard";

interface CardStackProps {
  roles: Role[];
  currentIndex: number;
  onSwipe: (direction: SwipeDirection) => void;
}

export function CardStack({ roles, currentIndex, onSwipe }: CardStackProps) {
  const visibleCards = roles.slice(currentIndex, currentIndex + 2);

  return (
    <div className="relative h-[480px] w-[340px] sm:h-[520px] sm:w-[380px]">
      <AnimatePresence>
        {visibleCards.map((role, i) => (
          <SwipeCard
            key={role.id}
            role={role}
            onSwipe={onSwipe}
            isTop={i === 0}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
