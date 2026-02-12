"use client";

import { useState, useCallback } from "react";
import { type Role, type SwipeDirection } from "@/types";

interface UseSwipeReturn {
  currentIndex: number;
  matchedRoles: Role[];
  skippedRoles: Role[];
  isFinished: boolean;
  latestMatch: Role | null;
  handleSwipe: (direction: SwipeDirection) => void;
  resetCards: () => void;
  clearLatestMatch: () => void;
}

export function useSwipe(roles: Role[]): UseSwipeReturn {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matchedRoles, setMatchedRoles] = useState<Role[]>([]);
  const [skippedRoles, setSkippedRoles] = useState<Role[]>([]);
  const [latestMatch, setLatestMatch] = useState<Role | null>(null);

  const isFinished = currentIndex >= roles.length;

  const handleSwipe = useCallback(
    (direction: SwipeDirection) => {
      if (currentIndex >= roles.length) return;

      const currentRole = roles[currentIndex];

      if (direction === "right") {
        setMatchedRoles((prev) => [...prev, currentRole]);
        setLatestMatch(currentRole);
      } else {
        setSkippedRoles((prev) => [...prev, currentRole]);
      }

      setCurrentIndex((prev) => prev + 1);
    },
    [currentIndex, roles]
  );

  const resetCards = useCallback(() => {
    setCurrentIndex(0);
    setMatchedRoles([]);
    setSkippedRoles([]);
    setLatestMatch(null);
  }, []);

  const clearLatestMatch = useCallback(() => {
    setLatestMatch(null);
  }, []);

  return {
    currentIndex,
    matchedRoles,
    skippedRoles,
    isFinished,
    latestMatch,
    handleSwipe,
    resetCards,
    clearLatestMatch,
  };
}
