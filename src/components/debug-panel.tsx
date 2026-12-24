import { available, useGameStore } from "@/lib/game-store";
import { other, type CardKind } from "@/lib/cards";
import { usePreferences } from "@/lib/preferences";

const COUNTED: CardKind[] = ["truth", "dare", "try"];

/** What the draw rules see, for the player on turn / their partner. Off by default. */
export function DebugPanel() {
  const on = usePreferences((state) => state.debugOverlay);
  const game = useGameStore((state) => state.game);
  if (!on || !game) return null;

  return (
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-0.5 rounded-lg bg-raised/60 px-3 py-2 font-mono text-[10px] leading-relaxed text-faint">
      <span>stage {game.tier}</span>
      <span>
        played {game.playedInTier}/{game.stageTarget}
      </span>
      <span>{game.phase}</span>
      <span>ideas {game.ideasDealt}</span>
      <span>{game.undressed ? "undressed" : "clothed"}</span>
      {COUNTED.map((kind) => (
        <span key={kind}>
          {kind} {available(game, kind).length}/{available(game, kind, other(game.turn)).length}
        </span>
      ))}
    </div>
  );
}
