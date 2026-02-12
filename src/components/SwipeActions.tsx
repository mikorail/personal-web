"use client";

import { type SwipeDirection } from "@/types";
import { cn } from "@/lib/utils";

interface SwipeActionsProps {
  onSwipe: (direction: SwipeDirection) => void;
  disabled: boolean;
}

export function SwipeActions({ onSwipe, disabled }: SwipeActionsProps) {
  return (
    <div className="flex items-center gap-6">
      <button
        onClick={() => onSwipe("left")}
        disabled={disabled}
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-full border-2 border-skip-red/50 text-skip-red transition-all hover:border-skip-red hover:bg-skip-red/10 active:scale-90",
          disabled && "cursor-not-allowed opacity-30"
        )}
        aria-label="Skip this role"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          className="h-6 w-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      <button
        onClick={() => onSwipe("right")}
        disabled={disabled}
        className={cn(
          "flex h-16 w-16 items-center justify-center rounded-full border-2 border-match-green/50 text-match-green transition-all hover:border-match-green hover:bg-match-green/10 active:scale-90",
          disabled && "cursor-not-allowed opacity-30"
        )}
        aria-label="Match with this role"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          className="h-7 w-7"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
          />
        </svg>
      </button>
    </div>
  );
}
