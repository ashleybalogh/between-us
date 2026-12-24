import {
  CLOSE_TIER,
  checkPool,
  type CardKind,
  type PromptCard,
  type StageNeed,
  type Tier,
} from "@/lib/cards";
import { ARC_DECK } from "@/data/arc-deck";
import { CONNECTION_DECK } from "@/data/connection-deck";
import { HEAT_DECK } from "@/data/heat-deck";
import { EXPLORATION_DECK } from "@/data/exploration-deck";
import { STRETCH_DECK } from "@/data/stretch-deck";

export type Mode = "together" | "connection" | "heat";

export type Stage = {
  tier: Tier;
  name: string;
  line: string;
  /** Cards played before the stage is done. */
  length: number;
  /**
   * What the engine deals, slot by slot: T truth, D dare, X try it. Turns
   * alternate, so odd and even slots are the two players: keep them balanced.
   * Left out, the player picks truth or dare instead.
   */
  pattern?: string;
  /** The furthest `step` each slot may deal. Past the end, anything goes. */
  steps?: string;
  /** Yes/no ideas offered on the way in. Stops early on a match. */
  ideas?: number;
};

type ModeRules = {
  label: string;
  blurb: string;
  stages: Stage[];
  /** Ask before going deeper: deeper, stay, or land. */
  checkpoints: boolean;
  pool: PromptCard[];
};

const only = (deck: PromptCard[], kind: CardKind) => deck.filter((card) => card.kind === kind);

/** The shared ideas are authored at tier 2 for Heat. Here they belong to stage 4. */
const sharedIdeas = only(EXPLORATION_DECK, "explore").map((card) => ({ ...card, tier: 4 as Tier }));

export const MODE_RULES: Record<Mode, ModeRules> = {
  together: {
    label: "The whole way",
    blurb: "Talk first. Then closer, then something new. You choose when to go deeper.",
    checkpoints: true,
    stages: [
      { tier: 1, name: "Know me", line: "Easy talk, light touch.", length: 4, pattern: "TTDD" },
      { tier: 2, name: "Trust me", line: "Honest talk, slower touch.", length: 6, pattern: "TTDTTD", steps: "111222" },
      { tier: 3, name: "Want me", line: "Say what you want. Take your time with it.", length: 6, pattern: "TDDTDD", steps: "111222" },
      { tier: 4, name: "Stretch", line: "Try something for a minute. Keep what you like.", length: 8, pattern: "XXTDXXDD", steps: "11223333", ideas: 3 },
    ],
    pool: [...ARC_DECK, ...sharedIdeas],
  },
  connection: {
    label: "Just talk",
    blurb: "Connection only. Goes deep, stays clothed.",
    checkpoints: false,
    stages: [
      { tier: 1, name: "Warm", line: "", length: 10 },
      { tier: 2, name: "Open", line: "", length: 10 },
      { tier: 3, name: "Deep", line: "", length: 10 },
    ],
    pool: CONNECTION_DECK,
  },
  heat: {
    label: "Just heat",
    blurb: "For nights when you've already done the talking.",
    checkpoints: false,
    stages: [
      { tier: 1, name: "Warm", line: "", length: 6, pattern: "TDDTDD" },
      { tier: 2, name: "Open", line: "", length: 6, pattern: "TDDTDD", ideas: 1 },
      { tier: 3, name: "Deep", line: "", length: 6, pattern: "TDDTDD", ideas: 1 },
    ],
    pool: [
      ...HEAT_DECK,
      ...STRETCH_DECK,
      ...EXPLORATION_DECK,
      ...CONNECTION_DECK.filter((card) => card.tier === CLOSE_TIER),
    ],
  },
};

export const MODE_LIST: Mode[] = ["together", "connection", "heat"];

export function stageFor(mode: Mode, tier: Tier): Stage | null {
  return MODE_RULES[mode].stages.find((stage) => stage.tier === tier) ?? null;
}

export function lastTier(mode: Mode): Tier {
  return MODE_RULES[mode].stages.at(-1)!.tier;
}

/** Whether the engine picks the kind instead of the player. */
export function surpriseFor(mode: Mode): boolean {
  return MODE_RULES[mode].stages.every((stage) => stage.pattern);
}

const KIND: Record<string, CardKind> = { T: "truth", D: "dare", X: "try" };

/** The kind for a slot. "Stay longer" runs past the end and starts the pattern again. */
export function kindAt(stage: Stage, slot: number): CardKind {
  const pattern = stage.pattern ?? "TD";
  return KIND[pattern[slot % pattern.length]!]!;
}

/** How far along a slot is. Stages without steps don't restrict anything. */
export function stepAt(stage: Stage | null, slot: number): 1 | 2 | 3 | undefined {
  if (!stage?.steps) return undefined;
  return (Number(stage.steps[slot] ?? 3) as 1 | 2 | 3) || 3;
}

/** The toy setting takes out one side or the other. */
export function poolFor(mode: Mode, toysInHouse?: boolean): PromptCard[] {
  const pool = MODE_RULES[mode].pool;
  if (toysInHouse === undefined) return pool;
  return pool.filter((card) => !card.toy || card.toy === (toysInHouse ? "needs" : "asks"));
}

function needs(mode: Mode): StageNeed[] {
  return MODE_RULES[mode].stages.map((stage) => {
    // One player draws every other slot. Allow for a swap on each.
    const worst = (letter: string) => {
      const pattern = stage.pattern;
      if (!pattern) return letter === "X" ? 0 : stage.length;
      const count = (from: number) =>
        [...pattern].filter((item, i) => i % 2 === from && item === letter).length;
      return Math.max(count(0), count(1)) * 2;
    };
    return { tier: stage.tier, truths: worst("T"), dares: worst("D"), tries: worst("X") };
  });
}

export type ModeInfo = {
  id: Mode;
  label: string;
  blurb: string;
  playable: boolean;
  problems: ReturnType<typeof checkPool>;
};

export function modeInfo(mode: Mode): ModeInfo {
  const problems = checkPool(MODE_RULES[mode].pool, needs(mode));
  return {
    id: mode,
    label: MODE_RULES[mode].label,
    blurb: MODE_RULES[mode].blurb,
    playable: !problems.some((problem) => problem.severity === "error"),
    problems,
  };
}
