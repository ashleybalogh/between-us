import { useEffect, useState } from "react";
import { PlayingCard } from "@/components/playing-card";
import { Button } from "@/components/ui/button";
import { DebugPanel } from "@/components/debug-panel";
import { ExploreVerdictPanel } from "@/components/explore-verdict";
import type { CardKind, Tier, TryVerdict } from "@/lib/cards";
import {
  available,
  currentBeats,
  displayName,
  possess,
  useGameStore,
} from "@/lib/game-store";
import { MODE_RULES, lastTier, stageFor, surpriseFor, type Mode } from "@/lib/modes";
import { cn } from "@/lib/utils";

function tap(ms = 12) {
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* some browsers throw */
  }
}

/** Where the night is: one mark per stage, then the landing. */
function TierRail({ tier, played, target, mode }: { tier: Tier; played: number; target: number; mode: Mode }) {
  const { stages } = MODE_RULES[mode];
  const stage = stageFor(mode, tier);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center justify-center gap-1.5" aria-hidden>
        {stages.map((step) => (
          <span
            key={step.tier}
            className={cn(
              "h-0.5 rounded-full transition-all duration-[var(--motion-fast)] ease-[var(--ease-out)]",
              step.tier < tier && "w-6 bg-accent",
              step.tier === tier && "w-10 bg-accent/60",
              step.tier > tier && "w-6 bg-border-strong",
            )}
          />
        ))}
        <span className={cn("h-0.5 w-3 rounded-full", stage ? "bg-border-strong" : "bg-accent")} />
      </div>
      <p className="text-[11px] uppercase tracking-[0.22em] text-faint">
        {stage?.name ?? "Land"}
        {stage ? <span className="sr-only">, {played} of {target} played</span> : null}
      </p>
    </div>
  );
}

const TRY_CHOICES: { id: TryVerdict; label: string; detail: string }[] = [
  { id: "more", label: "Yes, keep going", detail: "Stay with it as long as you like" },
  { id: "another-time", label: "Nice, next card", detail: "It can come up another night" },
  { id: "not-for-me", label: "Not for me", detail: "This card never comes up again" },
];

function KindButton({
  kind,
  remaining,
  onPick,
}: {
  kind: CardKind;
  remaining: number;
  onPick: (kind: CardKind) => void;
}) {
  return (
    <button
      type="button"
      disabled={!remaining}
      onClick={() => onPick(kind)}
      className="flex min-h-24 flex-1 flex-col items-center justify-center rounded-xl bg-raised px-4 py-5 shadow-[var(--shadow-border)] transition-[transform,box-shadow,opacity] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:shadow-[var(--shadow-border-hover)] active:not-disabled:scale-[0.96] disabled:opacity-40"
    >
      <span className="font-display text-3xl italic leading-none text-fg">{kind}</span>
      <span className="mt-2 text-[11px] uppercase tracking-[0.18em] text-muted tabular-nums">
        {remaining} left
      </span>
    </button>
  );
}

export function PlayView() {
  const game = useGameStore((state) => state.game);
  const names = useGameStore((state) => state.names);
  const pickKind = useGameStore((state) => state.pickKind);
  const drawNext = useGameStore((state) => state.drawNext);
  const nextBeat = useGameStore((state) => state.nextBeat);
  const swapCard = useGameStore((state) => state.swapCard);
  const passCard = useGameStore((state) => state.passCard);
  const resolveTry = useGameStore((state) => state.resolveTry);
  const goDeeper = useGameStore((state) => state.goDeeper);
  const stayHere = useGameStore((state) => state.stayHere);
  const endGame = useGameStore((state) => state.endGame);
  const setScreen = useGameStore((state) => state.setScreen);
  const [flipped, setFlipped] = useState(false);
  const [enjoying, setEnjoying] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  // The private card someone is looking at alone. By id, so a new card is
  // always face down from its very first frame.
  const [lookingAt, setLookingAt] = useState<string | null>(null);

  const faceUp =
    game?.phase === "reveal" ||
    game?.phase === "gratitude" ||
    game?.phase === "explore" ||
    game?.phase === "cooldown" ||
    game?.phase === "close";

  useEffect(() => {
    if (!faceUp || !game?.current) {
      setFlipped(false);
      return;
    }
    setFlipped(false);
    const timer = window.setTimeout(() => {
      setFlipped(true);
      tap(14);
    }, 160);
    return () => window.clearTimeout(timer);
  }, [game?.current?.id, faceUp]);

  useEffect(() => {
    setNote(null);
    setEnjoying(false);
  }, [game?.current?.id, game?.phase]);

  if (!game) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-6">
        <Button onClick={() => setScreen("home")}>Back</Button>
      </div>
    );
  }

  const hidden = game.phase === "explore" && lookingAt !== game.current?.id;
  const beats = currentBeats(game);
  const beat = beats[game.beat] ?? null;
  const truthLeft = available(game, "truth").length;
  const dareLeft = available(game, "dare").length;
  const deeper = stageFor(game.mode, (game.tier + 1) as Tier);
  const atLastStage = game.tier === lastTier(game.mode);
  const judging = game.phase === "reveal" && game.current?.kind === "try" && game.beat === 1;

  const surprise = surpriseFor(game.mode);
  const speaker = beat?.speaker ?? game.turn;
  const headline =
    hidden
      ? "Private"
      : game.phase === "gratitude" || game.phase === "explore" || game.phase === "cooldown"
      ? "Both of you"
      : game.phase === "checkpoint"
        ? "Check in"
      : game.phase === "close"
        ? "Together"
        : judging && game.current?.audience === "both"
          ? "Both of you"
          : displayName(names, speaker);

  function onDraw() {
    const result = drawNext();
    if (result === "empty") {
      setNote("Nothing left to deal at this depth.");
      return;
    }
    tap(10);
  }

  function onPick(kind: CardKind) {
    const result = pickKind(kind);
    if (result === "empty") {
      setNote(`No ${kind} cards left at this depth. Take the other one.`);
      return;
    }
    tap(10);
  }

  function onSwap() {
    if (swapCard() === "ok") tap(20);
    else setNote("Nothing left to swap for here. You can still pass.");
  }

  function onNext() {
    tap(10);
    nextBeat();
  }

  const lastBeat = game.phase === "reveal" && game.beat + 1 >= beats.length;

  return (
    <div className="flex min-h-dvh flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))]">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
        <header className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setScreen("home")}
            className="h-11 px-1 text-sm text-muted transition-colors duration-[var(--motion-quick)] hover:text-fg"
          >
            Close
          </button>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
            {game.phase === "over"
              ? "That's the night"
              : game.phase === "choose" || (game.phase === "reveal" && !judging)
                ? `${possess(names, game.turn)} turn`
                : ""}
          </p>
          <button
            type="button"
            onClick={endGame}
            className="h-11 px-1 text-sm text-muted transition-colors duration-[var(--motion-quick)] hover:text-fg"
          >
            {game.phase === "over" ? "" : game.phase === "close" ? "Finish" : "Stop"}
          </button>
        </header>

        {game.phase !== "over" ? (
          <div className="pt-3">
            <TierRail
              tier={game.tier}
              played={game.playedInTier}
              target={game.stageTarget}
              mode={game.mode}
            />
          </div>
        ) : null}

        <div className="flex flex-1 flex-col pt-4">
          {game.phase === "over" ? (
            <OverPanel />
          ) : (
            <>
              <p className="font-display text-center text-4xl italic leading-none text-fg">
                {headline}
              </p>
              <p className="mt-2 min-h-10 text-center text-sm leading-relaxed text-muted">
                {game.phase === "choose" &&
                  (note ??
                    (surprise
                      ? game.playedInTier === 0
                        ? stageFor(game.mode, game.tier)?.line || "Your card."
                        : "Your card."
                      : "Truth or dare."))}
                {game.phase === "gratitude" && "One thank you each before you go on."}
                {game.phase === "explore" &&
                  (hidden ? "Don't turn it over together." : "Would you like to try this?")}
                {game.phase === "cooldown" && "Not a card to get through. Take the time."}
                {game.phase === "close" && "Landing it."}
                {game.phase === "reveal" &&
                  (note ??
                    (enjoying
                      ? "Stay with it as long as you both like."
                      : judging
                        ? game.current?.audience === "both"
                          ? "Did you like that?"
                          : `${displayName(names, game.turn)} just tried that with you. Did you like it?`
                        : beat?.instruction))}
              </p>

              <div className="flex flex-1 flex-col items-center justify-center gap-4 py-6">
                {game.phase === "checkpoint" ? (
                  <p className="font-display max-w-xs text-center text-3xl italic leading-snug text-fg">
                    {atLastStage
                      ? "Keep playing, or land it here?"
                      : `Next is ${deeper?.name.toLowerCase()}. Ready, or stay here a bit?`}
                  </p>
                ) : (
                  <PlayingCard
                    card={hidden ? null : game.current}
                    flipped={faceUp && flipped && !hidden}
                    playerLabel={headline}
                  />
                )}
              </div>
            </>
          )}
        </div>

        {game.phase === "choose" && surprise ? (
          <Button size="xl" className="w-full" onClick={onDraw}>
            Draw
          </Button>
        ) : null}

        {game.phase === "choose" && !surprise ? (
          <div className="flex gap-3">
            <KindButton kind="truth" remaining={truthLeft} onPick={onPick} />
            <KindButton kind="dare" remaining={dareLeft} onPick={onPick} />
          </div>
        ) : null}

        {judging && !enjoying ? (
          <div className="flex flex-col gap-2">
            {TRY_CHOICES.map((choice) => (
              <Button
                key={choice.id}
                size="lg"
                variant={choice.id === "more" ? "solid" : "outline"}
                className="h-auto min-h-14 w-full flex-col gap-0.5 whitespace-normal py-2.5"
                onClick={() => (choice.id === "more" ? setEnjoying(true) : resolveTry(choice.id))}
              >
                <span>{choice.label}</span>
                <span className="text-xs font-normal opacity-70">{choice.detail}</span>
              </Button>
            ))}
          </div>
        ) : null}

        {judging && enjoying ? (
          <Button size="xl" className="w-full" onClick={() => resolveTry("more")}>
            Ready for the next one
          </Button>
        ) : null}

        {game.phase === "reveal" && !judging ? (
          <div className="flex flex-col gap-3">
            <Button size="lg" className="w-full" onClick={onNext}>
              {game.current?.kind === "try" ? "We tried it" : lastBeat ? "Done" : "Next"}
            </Button>
            <div className="flex gap-3">
              {game.beat === 0 && !game.swapUsed ? (
                <Button size="lg" variant="outline" className="flex-1" onClick={onSwap}>
                  Swap
                </Button>
              ) : null}
              <Button size="lg" variant="outline" className="flex-1" onClick={passCard}>
                Pass
              </Button>
            </div>
          </div>
        ) : null}

        {game.phase === "checkpoint" ? (
          <div className="flex flex-col gap-3">
            {atLastStage ? null : (
              <Button size="lg" className="w-full" onClick={goDeeper}>
                We&apos;re both ready
              </Button>
            )}
            <Button
              size="lg"
              variant={atLastStage ? "solid" : "outline"}
              className="w-full"
              onClick={stayHere}
            >
              {atLastStage ? "Two more" : "Stay here a bit"}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full"
              onClick={atLastStage ? goDeeper : endGame}
            >
              Land it here
            </Button>
          </div>
        ) : null}

        {game.phase === "explore" ? (
          <ExploreVerdictPanel
            key={game.current?.id}
            onLook={(looking) => setLookingAt(looking ? (game.current?.id ?? null) : null)}
          />
        ) : null}

        {game.phase === "gratitude" || game.phase === "cooldown" || game.phase === "close" ? (
          <Button size="xl" className="w-full" onClick={onNext}>
            {game.phase === "close" && game.closeIndex + 1 >= game.closeQueue.length
              ? "That's the night"
              : "Next"}
          </Button>
        ) : null}

        <DebugPanel />

        {game.phase === "over" ? (
          <div className="flex flex-col gap-3">
            <Button size="lg" className="w-full" onClick={() => setScreen("setup")}>
              Another night
            </Button>
            <Button size="lg" variant="outline" className="w-full" onClick={() => setScreen("home")}>
              Home
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function OverPanel() {
  const mode = useGameStore((state) => state.game?.mode);
  if (!mode) return null;
  // No counts. A tally of swaps or passes would make declining feel scored.
  return (
    <div className="stagger-in flex flex-1 flex-col items-center justify-center text-center">
      <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
        {MODE_RULES[mode].label}
      </p>
      <h2 className="font-display mt-4 text-5xl italic text-fg">That&apos;s the night.</h2>
      <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
        Put the phone down and stay where you are.
      </p>
    </div>
  );
}
