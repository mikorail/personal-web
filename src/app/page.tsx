"use client";

import { Header } from "@/components/Header";
import { CardStack } from "@/components/CardStack";
import { SwipeActions } from "@/components/SwipeActions";
import { MatchModal } from "@/components/MatchModal";
import { FinishedScreen } from "@/components/FinishedScreen";
import { useSwipe } from "@/hooks/useSwipe";
import { roles, profileInfo } from "@/data/roles";

export default function Home() {
  const {
    currentIndex,
    matchedRoles,
    isFinished,
    latestMatch,
    handleSwipe,
    resetCards,
    clearLatestMatch,
  } = useSwipe(roles);

  return (
    <div className="flex h-dvh flex-col">
      <Header />

      <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4">
        {/* Profile intro */}
        <div className="text-center">
          <h1 className="text-lg font-bold">{profileInfo.name}</h1>
          <p className="text-xs text-muted">Swipe right to match, left to skip</p>
        </div>

        {/* Card area */}
        {isFinished ? (
          <FinishedScreen matchedRoles={matchedRoles} onReset={resetCards} />
        ) : (
          <CardStack
            roles={roles}
            currentIndex={currentIndex}
            onSwipe={handleSwipe}
          />
        )}

        {/* Action buttons */}
        {!isFinished && (
          <SwipeActions onSwipe={handleSwipe} disabled={isFinished} />
        )}

        {/* Counter */}
        <p className="text-xs text-muted">
          {Math.min(currentIndex + 1, roles.length)} / {roles.length}
        </p>
      </main>

      {/* Match popup */}
      <MatchModal role={latestMatch} onClose={clearLatestMatch} />
    </div>
  );
}
