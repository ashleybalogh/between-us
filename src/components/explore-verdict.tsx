import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { ExploreVerdict, PlayerId } from "@/lib/cards";
import { displayName, useGameStore } from "@/lib/game-store";

const CHOICES: { id: ExploreVerdict; label: string }[] = [
  { id: "not-for-me", label: "Not for me" },
  { id: "not-tonight", label: "Not tonight" },
  { id: "tonight", label: "Tonight" },
];

type Step = "cover" | "first" | "handoff" | "second" | "revealed";

/**
 * Both answer in private, and only a match is ever shown. If it isn't a match,
 * neither is told what the other picked, so a yes never costs anything.
 * Backgrounding the app counts as not tonight.
 *
 * The card stays face down until one person says they're the only one looking,
 * and goes face down again for the handover. `onLook` tells the play screen
 * when it may show the card. Mount with a key per card so nothing carries over.
 */
export function ExploreVerdictPanel({ onLook }: { onLook: (looking: boolean) => void }) {
  const game = useGameStore((state) => state.game);
  const names = useGameStore((state) => state.names);
  const resolveExplore = useGameStore((state) => state.resolveExplore);
  const abandonExplore = useGameStore((state) => state.abandonExplore);
  const nextBeat = useGameStore((state) => state.nextBeat);

  const first = useRef<ExploreVerdict | null>(null);
  const second = useRef<ExploreVerdict | null>(null);
  const [step, setStep] = useState<Step>("cover");

  // Rule 3. Deliberately not an unmount cleanup: StrictMode's double-mount
  // would fire it on a perfectly live card.
  useEffect(() => {
    function onHide() {
      if (document.visibilityState !== "hidden") return;
      if (first.current !== null && second.current !== null) return;
      abandonExplore();
    }
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, [abandonExplore]);

  if (!game?.current) return null;

  const firstPlayer: PlayerId = game.turn;
  const secondPlayer: PlayerId = game.turn === "him" ? "her" : "him";

  function choose(verdict: ExploreVerdict) {
    if (step === "first") {
      first.current = verdict;
      onLook(false);
      setStep("handoff");
      return;
    }
    if (step === "second") {
      second.current = verdict;
      resolveExplore(first.current ?? "not-tonight", verdict);
      onLook(true);
      setStep("revealed");
    }
  }

  if (step === "cover" || step === "handoff") {
    const holder = displayName(names, step === "cover" ? firstPlayer : secondPlayer);
    return (
      <div className="flex flex-col gap-3">
        <p className="text-center text-sm leading-relaxed text-muted">
          {step === "cover"
            ? `This next one is private. ${holder}, take the phone and turn it away. You'll each answer alone, and you only find out if you both say yes.`
            : `Locked in. Pass the phone to ${holder}, and don't give anything away.`}
        </p>
        <Button
          size="xl"
          className="w-full"
          onClick={() => {
            onLook(true);
            setStep(step === "cover" ? "first" : "second");
          }}
        >
          Only I can see it
        </Button>
      </div>
    );
  }

  if (step === "revealed") {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-center text-sm leading-relaxed text-muted">
          {game.ideaMatched
            ? "You can both look now. You both said tonight, so a small version of it comes up next."
            : "You can both look now. Not this one tonight, and nobody has to say why."}
        </p>
        <Button size="xl" className="w-full" onClick={nextBeat}>
          Carry on
        </Button>
      </div>
    );
  }

  const who = step === "first" ? firstPlayer : secondPlayer;

  return (
    <div className="flex flex-col gap-3">
      <p className="text-center text-sm leading-relaxed text-muted">
        {displayName(names, who)}, just you. Keep a straight face.
      </p>
      {/* Equal weight on purpose. Tonight is not the natural next step. */}
      <div className="grid grid-cols-3 gap-2">
        {CHOICES.map((choice) => (
          <button
            key={choice.id}
            type="button"
            onClick={() => choose(choice.id)}
            className="min-h-16 rounded-xl bg-raised px-2 py-3 text-sm leading-tight text-fg shadow-[var(--shadow-border)] transition-[transform,box-shadow] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:shadow-[var(--shadow-border-hover)] active:scale-[0.96]"
          >
            {choice.label}
          </button>
        ))}
      </div>
    </div>
  );
}
