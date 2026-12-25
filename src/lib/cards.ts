export type PlayerId = "him" | "her";

export type CardKind =
  | "setup"
  | "truth"
  | "dare"
  | "try"
  | "gratitude"
  | "explore"
  | "cooldown"
  | "close";

export type Audience = "both" | "him" | "her";

/**
 * 0  setup     dealt first, in order, always
 * 1  warm      low disclosure / low contact
 * 2  open      real disclosure / real contact
 * 3  deep      the cards that only work once you're already there
 * 4  stretch   only The Whole Way uses it
 * 5  close     landing the night, in every mode
 */
export type Tier = 0 | 1 | 2 | 3 | 4 | 5;

/** Close cards are dealt one per slot, so a night never lands the same way twice. */
export type CloseSlot = "body" | "stop" | "photos" | "check" | "want" | "thanks";

export const CLOSE_TIER: Tier = 5;

/** The landing runs in this order. `photos` and `stop` only when they apply. */
export const CLOSE_ORDER: CloseSlot[] = ["body", "stop", "photos", "check", "want", "thanks"];

export interface PromptCard {
  id: string;
  kind: CardKind;
  audience: Audience;
  tier: Tier;
  text: string;
  /** Both partners answer, asker second. Default true for truths. */
  reciprocal?: boolean;
  /** Listener beat. Shown after the answer, before the next draw. */
  followUp?: string;
  /** Explore cards only: the small first version dealt when both say tonight. */
  starter?: string;
  /** Explore cards only: a real stretch, not something close to what they do. */
  edge?: boolean;
  /** Close cards only. */
  slot?: CloseSlot;
  /** "needs" a toy in the house, or "asks" whether you'd want one. */
  toy?: "needs" | "asks";
  /** Assumes someone still has clothes on. */
  needsClothes?: boolean;
  /** After this card, assume clothes are off. */
  strips?: boolean;
  /** A finisher. Only dealt in the last slot of a stage. */
  late?: boolean;
  /** How far along a stage this belongs. Left out means 1, fine from the start. */
  step?: 1 | 2 | 3;
  /** Involves a photo, so the close must deal with it. */
  photo?: boolean;
}

export type RawCard = Omit<PromptCard, "id">;

/**
 * An id comes from the words on the card, never its place in the deck. A saved
 * "not for me" points at an id, so adding or moving cards must not change it.
 * Rewording a card makes it a new card.
 */
export function cardId(slug: string, text: string): string {
  let hash = 5381;
  for (let i = 0; i < text.length; i += 1) hash = ((hash * 33) ^ text.charCodeAt(i)) >>> 0;
  return `${slug}-${hash.toString(36)}`;
}

/** The tier from which a deck's dares assume clothes are off. */
const BARE_FROM: Record<string, Tier> = { heat: 3, stretch: 3, arc: 4 };

export const buildDeck = (raw: RawCard[], slug: string): PromptCard[] =>
  raw.map((card) => {
    const bareFrom = BARE_FROM[slug];
    const physical = card.kind === "dare" || card.kind === "try";
    return {
      // A truth written for one person is answered by that person alone.
      reciprocal: card.kind === "truth" ? card.audience === "both" : undefined,
      strips:
        physical && bareFrom !== undefined && card.tier >= bareFrom && !card.needsClothes
          ? true
          : undefined,
      ...card,
      id: cardId(slug, card.text),
    };
  });

/** Outcome of an `explore` card. Only "not-for-me" outlives the night. */
export type ExploreVerdict = "not-for-me" | "not-tonight" | "tonight";

/**
 * Cooldown cards are dealt automatically inside a mode's last stage, never
 * picked, never swapped. One after every COOLDOWN_EVERY cards, and one on the
 * way into the close.
 *
 * They are the landing between intense cards, not the end of the night. The
 * close cards still run separately.
 */
export const COOLDOWN_EVERY = 3;

/** The verdict on a `try` card, given by the person who felt it. */
export type TryVerdict = "more" | "another-time" | "not-for-me";

/** How many cards "stay here a bit longer" adds. Even, so turns stay fair. */
export const STAY_CARDS = 2;

export type TierIndex = Record<Tier, PromptCard[]>;

export function byTier(cards: PromptCard[]): TierIndex {
  const index: TierIndex = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [] };
  for (const card of cards) index[card.tier].push(card);
  return index;
}

export function other(player: PlayerId): PlayerId {
  return player === "him" ? "her" : "him";
}

/** A card is dealable to a player when it is addressed to them or to both. */
export function addressed(card: PromptCard, player: PlayerId): boolean {
  return card.audience === "both" || card.audience === player;
}

export function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = next[i];
    const b = next[j];
    if (a === undefined || b === undefined) continue;
    next[i] = b;
    next[j] = a;
  }
  return next;
}

export type DrawOptions = {
  tier: Tier;
  kind: CardKind;
  player: PlayerId;
  exclude?: string;
  /** Someone has already been undressed tonight. */
  undressed?: boolean;
  /** This is the last slot of the stage, so finishers are allowed. */
  lastSlot?: boolean;
  /** The furthest step the stage has reached. */
  step?: 1 | 2 | 3;
};

/** The current tier only, never lower or higher, minus cards the moment rules out. */
export function playable(
  cards: PromptCard[],
  remainingIds: string[],
  opts: DrawOptions,
): PromptCard[] {
  const remaining = new Set(remainingIds);
  return cards.filter(
    (card) =>
      remaining.has(card.id) &&
      card.id !== opts.exclude &&
      card.tier === opts.tier &&
      card.kind === opts.kind &&
      addressed(card, opts.player) &&
      !(card.needsClothes && opts.undressed) &&
      !(card.late && !opts.lastSlot) &&
      (card.step ?? 1) <= (opts.step ?? 3),
  );
}

export function draw(cards: PromptCard[], remainingIds: string[], opts: DrawOptions) {
  const pool = playable(cards, remainingIds, opts);
  // In the last slot of the last stage a finisher is the point, if there is one.
  const late = pool.filter((card) => card.late);
  if (late.length) return shuffle(late)[0] ?? null;
  // Once things have moved on, don't drop back to an opening card if there's a choice.
  const onward = opts.step && opts.step > 1 ? pool.filter((card) => (card.step ?? 1) > 1) : [];
  return shuffle(onward.length ? onward : pool)[0] ?? null;
}

/**
 * The beats a card is played in.
 *
 * A listener line comes straight after the answer it responds to. On a truth
 * both people answer, that means answer, response, answer, response.
 * A try card is asked for, done for a minute, then judged by whoever felt it.
 */
export type Beat = { speaker: PlayerId; instruction: string };

export function beatsFor(card: PromptCard, turn: PlayerId): Beat[] {
  const partner = other(turn);
  if (card.kind === "try") {
    return [
      { speaker: turn, instruction: "Ask if they're up for it. If yes, try it for about a minute." },
      { speaker: partner, instruction: "Did you like it?" },
    ];
  }
  if (card.kind !== "truth") {
    const beats: Beat[] = [
      { speaker: turn, instruction: card.audience === "both" ? "Your card. It takes both of you." : "This one's yours to do." },
    ];
    if (card.followUp) beats.push({ speaker: partner, instruction: card.followUp });
    return beats;
  }
  const both = card.reciprocal !== false;
  const order = both ? [partner, turn] : [turn];
  return order.flatMap((speaker, i) => {
    const beats: Beat[] = [
      { speaker, instruction: !both ? "This one's just for you to answer." : i === 0 ? "You answer first." : "Now you answer it." },
    ];
    if (card.followUp) beats.push({ speaker: other(speaker), instruction: card.followUp });
    return beats;
  });
}

/* ------------------------------------------------------------------ *
 * Deck validation
 *
 * The gap that matters is a tier where one kind runs dry: a player who only
 * ever picks truth stops escalating and rides the tier instead. A tier needs
 * enough of BOTH kinds to carry the gate even if both players pick the same
 * one every turn.
 * ------------------------------------------------------------------ */

export type DeckProblem = { severity: "error" | "warn"; where: string; detail: string };

/**
 * Every card stands alone. The shuffle promises nothing about what came before
 * or what comes next, so a card may say "for five minutes" but not "for the
 * next three cards".
 */
const NEIGHBOR_REFERENCE: RegExp[] = [
  /\bnext (two|three|four|five|\d+) cards?\b/i,
  /\byou both said yes\b/i,
  /\bjust (read|said|did|drew|played|picked|answered)\b/i,
  /\b(last|previous|preceding) card\b/i,
  /\bthe card before\b/i,
  /\bthat (last|previous) one\b/i,
  // A card opening with "Same" carries its instruction over from whatever
  // happened to precede it, which the shuffle does not promise.
  /^\s*(same|likewise|now the same)\b/i,
];

export type StageNeed = { tier: Tier; truths: number; dares: number; tries: number };

/** `stages` is how many of each kind one player may need, per stage. */
export function checkPool(pool: PromptCard[], stages: StageNeed[]): DeckProblem[] {
  const problems: DeckProblem[] = [];
  const add = (severity: DeckProblem["severity"], where: string, detail: string) =>
    problems.push({ severity, where, detail });

  if (!pool.some((card) => card.tier === 0)) add("error", "setup", "no setup cards to open on");

  for (const stage of stages) {
    for (const [kind, need] of [
      ["truth", stage.truths],
      ["dare", stage.dares],
      ["try", stage.tries],
    ] as const) {
      for (const player of ["him", "her"] as const) {
        // Worst case: no toy, clothes off, not the last slot.
        const count = pool.filter(
          (card) =>
            card.tier === stage.tier &&
            card.kind === kind &&
            addressed(card, player) &&
            !card.needsClothes &&
            !card.late &&
            card.toy !== "needs",
        ).length;
        if (count < need) {
          add("error", `stage ${stage.tier} / ${kind}`, `${count} for ${player}, needs ${need}`);
        }
      }
    }
    if (
      stage.tier > 1 &&
      !pool.some((card) => card.kind === "gratitude" && card.tier === stage.tier - 1)
    ) {
      add("error", "gratitude", `none for the crossing into stage ${stage.tier}`);
    }
  }

  for (const slot of ["body", "want"] as const) {
    if (!pool.some((card) => card.slot === slot)) add("error", "close", `no ${slot} card`);
  }

  if (new Set(pool.map((card) => card.id)).size !== pool.length) {
    add("error", "ids", "two cards share an id, so they have the same words");
  }
  for (const card of pool) {
    if (card.kind === "explore" && !card.starter) add("error", card.id, "idea has no starter");
    if (card.kind === "close" && !card.slot) add("error", card.id, "close card has no slot");
    if (card.photo && !pool.some((item) => item.slot === "photos")) {
      add("error", card.id, "takes a photo but the close never deals with it");
    }
    if (NEIGHBOR_REFERENCE.some((pattern) => pattern.test(card.text))) {
      add("error", card.id, `depends on another card: "${card.text.slice(0, 60)}"`);
    }
  }
  return problems;
}
