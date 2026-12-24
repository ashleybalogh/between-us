import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  CLOSE_ORDER,
  CLOSE_TIER,
  COOLDOWN_EVERY,
  STAY_CARDS,
  addressed,
  beatsFor,
  draw,
  other,
  playable,
  shuffle,
  type Beat,
  type CardKind,
  type ExploreVerdict,
  type PlayerId,
  type PromptCard,
  type Tier,
  type TryVerdict,
} from "@/lib/cards";
import { excludedIds, useExclusions } from "@/lib/exclusions";
import {
  MODE_RULES,
  kindAt,
  lastTier,
  poolFor,
  stageFor,
  stepAt,
  surpriseFor,
  type Mode,
} from "@/lib/modes";
import { toysInHouse } from "@/lib/preferences";

export type Screen = "home" | "setup" | "play" | "settings";

/**
 * setup      the tier-0 cards, in order, before anything is dealt
 * choose     waiting for a draw (or for truth or dare, where players pick)
 * reveal     a card is face up, played one beat at a time
 * checkpoint a stage is done: go deeper, stay, or land
 * gratitude  dealt on the way into a stage
 * explore    a yes/no idea on the way into a stage, answered privately
 * cooldown   a breather inside the last stage
 * close      landing the night
 * over       done
 */
export type Phase =
  | "setup"
  | "choose"
  | "reveal"
  | "checkpoint"
  | "gratitude"
  | "explore"
  | "cooldown"
  | "close"
  | "over";

export type HistoryEntry = {
  player: PlayerId;
  kind: CardKind;
  tier: Tier;
  cardId: string;
  text: string;
  action: "played" | "swapped" | "passed";
};

export type GameState = {
  mode: Mode;
  phase: Phase;
  tier: Tier;
  turn: PlayerId;
  cards: PromptCard[];
  remainingIds: string[];
  setupQueue: string[];
  setupIndex: number;
  closeQueue: string[];
  closeIndex: number;
  current: PromptCard | null;
  /** Index into `beatsFor(current, turn)`. */
  beat: number;
  /** One swap per card. After that, pass is still there. */
  swapUsed: boolean;
  /** Cards played in this stage. Swaps and passes do not count. */
  playedInTier: number;
  /** How many this stage runs to. Grows when they choose to stay. */
  stageTarget: number;
  /** Ideas offered on the way into this stage. */
  ideasDealt: number;
  /** The joint outcome of the idea face up, once both answers are in. */
  ideaMatched: boolean | null;
  /** Starters waiting for the stage to open, one per match. */
  starters: PromptCard[];
  undressed: boolean;
  photoTaken: boolean;
  /** Where a breather hands back to. */
  afterCooldown: "turn" | "end";
  history: HistoryEntry[];
};

type GameStore = {
  hydrated: boolean;
  screen: Screen;
  names: Record<PlayerId, string>;
  game: GameState | null;
  setHydrated: (value: boolean) => void;
  setScreen: (screen: Screen) => void;
  setName: (player: PlayerId, name: string) => void;
  startGame: (mode: Mode) => void;
  advanceSetup: () => void;
  pickKind: (kind: CardKind) => "ok" | "empty";
  drawNext: () => "ok" | "empty";
  nextBeat: () => void;
  swapCard: () => "ok" | "used" | "unavailable";
  passCard: () => void;
  resolveTry: (verdict: TryVerdict) => void;
  resolveExplore: (mine: ExploreVerdict, theirs: ExploreVerdict) => void;
  /** Backgrounding mid-answer counts as not tonight. */
  abandonExplore: () => void;
  goDeeper: () => void;
  stayHere: () => void;
  /** End from anywhere in play. Lands first; ending again skips the landing. */
  endGame: () => void;
  leaveGame: () => void;
};

const SAVE_VERSION = 4;

function freshGame(mode: Mode): GameState {
  const excluded = excludedIds();
  const cards = poolFor(mode, toysInHouse()).filter((card) => !excluded.has(card.id));
  const setupQueue = cards.filter((card) => card.tier === 0).map((card) => card.id);

  return {
    mode,
    phase: "setup",
    tier: 0,
    turn: Math.random() < 0.5 ? "him" : "her",
    cards,
    remainingIds: cards.filter((card) => card.tier !== 0).map((card) => card.id),
    setupQueue,
    setupIndex: 0,
    closeQueue: [],
    closeIndex: 0,
    current: cards.find((card) => card.id === setupQueue[0]) ?? null,
    beat: 0,
    swapUsed: false,
    playedInTier: 0,
    stageTarget: stageFor(mode, 1)?.length ?? 0,
    ideasDealt: 0,
    ideaMatched: null,
    starters: [],
    undressed: false,
    photoTaken: false,
    afterCooldown: "turn",
    history: [],
  };
}

function entryFor(
  card: PromptCard,
  player: PlayerId,
  action: HistoryEntry["action"] = "played",
): HistoryEntry {
  return { player, kind: card.kind, tier: card.tier, cardId: card.id, text: card.text, action };
}

const without = (game: GameState, id: string) => game.remainingIds.filter((item) => item !== id);

function optsFor(game: GameState, kind: CardKind, player: PlayerId = game.turn) {
  return {
    tier: game.tier,
    kind,
    player,
    undressed: game.undressed,
    lastSlot: game.playedInTier === game.stageTarget - 1,
    step: stepAt(stageFor(game.mode, game.tier), game.playedInTier),
  };
}

/** What could be dealt right now, by the same rules the draw uses. */
export function available(game: GameState, kind: CardKind, player: PlayerId = game.turn) {
  return playable(game.cards, game.remainingIds, optsFor(game, kind, player));
}

const PLAYED_KINDS: CardKind[] = ["dare", "truth", "try"];

/** Which kind this slot deals, or another if that one has run out. */
function slotKind(game: GameState): CardKind | null {
  const stage = stageFor(game.mode, game.tier);
  if (!stage) return null;
  const wanted = kindAt(stage, game.playedInTier);
  return [wanted, ...PLAYED_KINDS].find((kind) => available(game, kind).length) ?? null;
}

/** Hand over to the next player, dealing a waiting starter first. */
function nextTurn(game: GameState): GameState {
  const base: GameState = { ...game, beat: 0, swapUsed: false, ideaMatched: null };
  const [starter, ...starters] = game.starters;
  if (starter) return { ...base, phase: "reveal", current: starter, swapUsed: true, starters };

  // Passing can empty a player's pool. Give the turn to the other one, and end
  // the stage only when neither has anything left.
  if (!PLAYED_KINDS.some((kind) => available(base, kind).length)) {
    const partner = { ...base, turn: other(base.turn) };
    if (!PLAYED_KINDS.some((kind) => available(partner, kind).length)) return stageDone(base);
    return { ...partner, phase: "choose", current: null };
  }
  return { ...base, phase: "choose", current: null };
}

function dealIdea(game: GameState): GameState | null {
  const limit = stageFor(game.mode, game.tier)?.ideas ?? 0;
  if (game.ideasDealt >= limit || game.starters.length) return null;
  const ideas = shuffle(
    game.cards.filter((item) => item.kind === "explore" && game.remainingIds.includes(item.id)),
  );
  // Alternate comfortable and stretch, starting on either, so a run of ideas
  // never feels all safe or all far out.
  const wantEdge =
    game.phase === "explore" && game.current ? !game.current.edge : Math.random() < 0.5;
  const card = ideas.find((item) => Boolean(item.edge) === wantEdge) ?? ideas[0];
  if (!card) return null;
  return {
    ...game,
    phase: "explore",
    current: card,
    ideasDealt: game.ideasDealt + 1,
    ideaMatched: null,
    // Gone for the night whatever the answer, so it can't come round twice.
    remainingIds: without(game, card.id),
    beat: 0,
  };
}

function dealCooldown(game: GameState, then: "turn" | "end"): GameState | null {
  const [card] = shuffle(
    game.cards.filter(
      (item) =>
        item.kind === "cooldown" &&
        game.remainingIds.includes(item.id) &&
        addressed(item, game.turn),
    ),
  );
  if (!card) return null;
  return {
    ...game,
    phase: "cooldown",
    current: card,
    afterCooldown: then,
    remainingIds: without(game, card.id),
    beat: 0,
  };
}

/** One card per slot, in order: body first, thanks last. */
function enterClose(game: GameState, endedEarly = false): GameState {
  const closeQueue = CLOSE_ORDER.flatMap((slot) => {
    if (slot === "photos" && !game.photoTaken) return [];
    if (slot === "stop" && !(endedEarly && game.undressed)) return [];
    const [card] = shuffle(
      game.cards.filter((item) => item.kind === "close" && item.slot === slot),
    );
    return card ? [card.id] : [];
  });
  const first = game.cards.find((card) => card.id === closeQueue[0]) ?? null;
  return {
    ...game,
    tier: CLOSE_TIER,
    phase: first ? "close" : "over",
    closeQueue,
    closeIndex: 0,
    current: first,
    beat: 0,
    starters: [],
  };
}

function enterTier(game: GameState, tier: Tier): GameState {
  const base: GameState = {
    ...game,
    tier,
    playedInTier: 0,
    stageTarget: stageFor(game.mode, tier)?.length ?? 0,
    ideasDealt: 0,
    beat: 0,
    swapUsed: false,
  };
  // Gratitude looks back, so it comes from the stage just finished.
  const [thanks] = shuffle(
    game.cards.filter(
      (card) =>
        card.kind === "gratitude" &&
        card.tier === tier - 1 &&
        game.remainingIds.includes(card.id),
    ),
  );
  if (!thanks) return dealIdea(base) ?? nextTurn(base);
  return { ...base, phase: "gratitude", current: thanks, remainingIds: without(base, thanks.id) };
}

function stageDone(game: GameState): GameState {
  if (MODE_RULES[game.mode].checkpoints) return { ...game, phase: "checkpoint", current: null };
  return leaveStage(game);
}

function leaveStage(game: GameState): GameState {
  if (game.tier >= lastTier(game.mode)) return dealCooldown(game, "end") ?? enterClose(game);
  return enterTier(game, (game.tier + 1) as Tier);
}

/** A card has been played through. */
function finishCard(game: GameState, card: PromptCard): GameState {
  const isStarter = card.kind === "explore";
  const next: GameState = {
    ...game,
    remainingIds: without(game, card.id),
    // A starter is a bonus: it takes no slot and no turn.
    playedInTier: game.playedInTier + (isStarter ? 0 : 1),
    turn: isStarter ? game.turn : other(game.turn),
    undressed: game.undressed || Boolean(card.strips),
    photoTaken: game.photoTaken || Boolean(card.photo),
    history: [...game.history, entryFor(card, game.turn)],
  };
  if (next.playedInTier >= next.stageTarget) return stageDone(next);
  if (
    !isStarter &&
    next.tier === lastTier(next.mode) &&
    next.playedInTier % COOLDOWN_EVERY === 0
  ) {
    const cooled = dealCooldown(next, "turn");
    if (cooled) return cooled;
  }
  return nextTurn(next);
}

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => {
      const deal = (kind: CardKind | null): "ok" | "empty" => {
        const game = get().game;
        if (!game || game.phase !== "choose" || !kind) return "empty";
        const card = draw(game.cards, game.remainingIds, optsFor(game, kind));
        if (!card) return "empty";
        set({ game: { ...game, phase: "reveal", current: card, beat: 0, swapUsed: false } });
        return "ok";
      };

      return {
        hydrated: false,
        screen: "home",
        names: { him: "Him", her: "Her" },
        game: null,

        setHydrated: (value) => set({ hydrated: value }),
        setScreen: (screen) => set({ screen }),
        setName: (player, name) =>
          set((state) => ({ names: { ...state.names, [player]: name.slice(0, 18) } })),

        startGame: (mode) => set({ game: freshGame(mode), screen: "setup" }),

        advanceSetup: () => {
          const game = get().game;
          if (!game || game.phase !== "setup") return;
          const setupIndex = game.setupIndex + 1;
          if (setupIndex >= game.setupQueue.length) {
            set({
              game: { ...game, phase: "choose", tier: 1, setupIndex, current: null },
              screen: "play",
            });
            return;
          }
          const current =
            game.cards.find((card) => card.id === game.setupQueue[setupIndex]) ?? null;
          set({ game: { ...game, setupIndex, current } });
        },

        pickKind: (kind) => deal(kind),
        drawNext: () => {
          const game = get().game;
          if (!game || !surpriseFor(game.mode)) return "empty";
          return deal(slotKind(game));
        },

        nextBeat: () => {
          const game = get().game;
          if (!game) return;
          const card = game.current;
          if (!card) return;
          const logged = { ...game, history: [...game.history, entryFor(card, game.turn)] };

          if (game.phase === "gratitude") {
            set({ game: dealIdea(logged) ?? nextTurn(logged) });
          } else if (game.phase === "explore") {
            if (game.ideaMatched === null) return;
            set({ game: dealIdea(game) ?? nextTurn(game) });
          } else if (game.phase === "cooldown") {
            set({ game: game.afterCooldown === "end" ? enterClose(logged) : nextTurn(logged) });
          } else if (game.phase === "close") {
            const closeIndex = game.closeIndex + 1;
            const next = game.cards.find((item) => item.id === game.closeQueue[closeIndex]);
            set({
              game: next
                ? { ...logged, closeIndex, current: next }
                : { ...logged, phase: "over", current: null },
            });
          } else if (game.phase === "reveal") {
            if (game.beat + 1 < beatsFor(card, game.turn).length) {
              set({ game: { ...game, beat: game.beat + 1 } });
            } else if (card.kind !== "try") {
              set({ game: finishCard(game, card) });
            }
          }
        },

        /** The one receiving decides. A no removes the card for good. */
        resolveTry: (verdict) => {
          const game = get().game;
          if (!game?.current || game.phase !== "reveal" || game.current.kind !== "try") return;
          if (verdict === "not-for-me") useExclusions.getState().exclude(game.current.id);
          set({ game: finishCard(game, game.current) });
        },

        swapCard: () => {
          const game = get().game;
          if (!game?.current || game.phase !== "reveal") return "unavailable";
          if (game.swapUsed || game.beat > 0) return "used";
          const card = game.current;
          const replacement = draw(game.cards, game.remainingIds, {
            ...optsFor(game, card.kind),
            exclude: card.id,
          });
          if (!replacement) return "unavailable";
          set({
            game: {
              ...game,
              remainingIds: without(game, card.id),
              current: replacement,
              swapUsed: true,
              history: [...game.history, entryFor(card, game.turn, "swapped")],
            },
          });
          return "ok";
        },

        /** Same player draws again. Passing never moves the night deeper. */
        passCard: () => {
          const game = get().game;
          if (!game?.current || game.phase !== "reveal") return;
          set({
            game: nextTurn({
              ...game,
              remainingIds: without(game, game.current.id),
              history: [...game.history, entryFor(game.current, game.turn, "passed")],
            }),
          });
        },

        resolveExplore: (mine, theirs) => {
          const game = get().game;
          if (!game?.current || game.phase !== "explore" || game.ideaMatched !== null) return;
          const card = game.current;
          if (mine === "not-for-me" || theirs === "not-for-me") {
            useExclusions.getState().exclude(card.id);
          }
          const matched = mine === "tonight" && theirs === "tonight";
          set({
            game: {
              ...game,
              ideaMatched: matched,
              starters: matched
                ? [...game.starters, { ...card, text: card.starter ?? card.text }]
                : game.starters,
            },
          });
        },

        abandonExplore: () => {
          const game = get().game;
          if (!game || game.phase !== "explore" || game.ideaMatched !== null) return;
          set({ game: nextTurn(game) });
        },

        goDeeper: () => {
          const game = get().game;
          if (game?.phase === "checkpoint") set({ game: leaveStage(game) });
        },

        stayHere: () => {
          const game = get().game;
          if (game?.phase !== "checkpoint") return;
          set({ game: nextTurn({ ...game, stageTarget: game.playedInTier + STAY_CARDS }) });
        },

        endGame: () => {
          const game = get().game;
          if (!game || game.phase === "over") return;
          set({
            game:
              game.phase === "close"
                ? { ...game, phase: "over", current: null }
                : enterClose(game, game.phase !== "checkpoint"),
          });
        },
        leaveGame: () => set({ screen: "home" }),
      };
    },
    {
      name: "between-us-v3",
      version: SAVE_VERSION,
      // Older nights don't fit the new rules. Keep the names, drop the night.
      migrate: (saved) => {
        const names = (saved as { names?: Record<PlayerId, string> } | null)?.names;
        return { names: names ?? { him: "Him", her: "Her" }, game: null, screen: "home" } as never;
      },
      partialize: (state) => ({ names: state.names, game: state.game, screen: state.screen }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);

export function currentBeats(game: GameState | null): Beat[] {
  if (!game?.current || game.phase !== "reveal") return [];
  return beatsFor(game.current, game.turn);
}

export function displayName(names: Record<PlayerId, string>, player: PlayerId) {
  const value = names[player].trim();
  if (value) return value;
  return player === "him" ? "Him" : "Her";
}

export function possess(names: Record<PlayerId, string>, player: PlayerId) {
  const name = displayName(names, player);
  if (name.toLowerCase() === "him") return "His";
  if (name.toLowerCase() === "her") return "Her";
  return name.endsWith("s") ? `${name}'` : `${name}'s`;
}
