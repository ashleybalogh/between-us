/** Plays thousands of nights through the real store and checks the sequence. */
import { createServer } from "vite";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
globalThis.localStorage = {
  _d: new Map(),
  getItem(k) { return this._d.get(k) ?? null; },
  setItem(k, v) { this._d.set(k, String(v)); },
  removeItem(k) { this._d.delete(k); },
};
globalThis.window = { addEventListener() {}, localStorage: globalThis.localStorage };

const server = await createServer({
  root,
  configFile: resolve(root, "vite.config.ts"),
  server: { middlewareMode: true },
  logLevel: "silent",
});
const failures = new Map();
const check = (ok, message) => { if (!ok) failures.set(message, (failures.get(message) ?? 0) + 1); };
const chance = (p) => Math.random() < p;
const pick = (list) => list[Math.floor(Math.random() * list.length)];

try {
  const { useGameStore, available } = await server.ssrLoadModule("/src/lib/game-store.ts");
  const { useExclusions } = await server.ssrLoadModule("/src/lib/exclusions.ts");
  const { usePreferences } = await server.ssrLoadModule("/src/lib/preferences.ts");
  const { beatsFor, other, CLOSE_ORDER } = await server.ssrLoadModule("/src/lib/cards.ts");
  const { MODE_LIST, MODE_RULES, kindAt, stepAt, poolFor, stageFor, surpriseFor } =
    await server.ssrLoadModule("/src/lib/modes.ts");
  const S = () => useGameStore.getState();
  const dealt = new Map();
  const stepBack = [0, 0];

  /** One night. `p` sets how often they swap, pass, stay, stop, or match. */
  function night(mode, p) {
    S().startGame(mode);
    const label = `${mode}`;
    const seen = new Set();
    const slots = {};
    let tier = 0, last = null, matched = [], startersDealt = [], stopped = false;
    let lastIdea = null, ideasSeen = new Set(), undressed = false, photo = false, guard = 0, stays = 0, closeSlots = [], turns = {};
    while (S().game.phase !== "over" && guard++ < 1500) {
      const g = S().game, card = g.current;
      check(g.tier >= tier, `${label}: went back a stage`);
      check(g.tier <= tier + 1 || g.phase === "close", `${label}: skipped a stage`);
      tier = g.tier;
      const key = card && `${card.id}|${g.phase}`;
      if (card && key !== last) {
        last = key;
        check(!seen.has(key), `${label}: ${card.id} came up twice`);
        seen.add(key);
        (dealt.get(mode) ?? dealt.set(mode, new Set()).get(mode)).add(card.id);
        if (g.phase === "reveal" && card.kind !== "explore") {
          check(card.tier === g.tier, `${label}: card from the wrong stage`);
          check(card.audience === "both" || card.audience === g.turn, `${label}: card for the wrong player`);
          check(!(card.needsClothes && undressed), `${label}: needs clothes after undressing`);
          const step = stepAt(stageFor(mode, g.tier), g.playedInTier);
          check(!step || (card.step ?? 1) <= step, `${label}: card came too early for its step`);
          if (step === 3 && (card.kind === "try" || card.kind === "dare")) stepBack[(card.step ?? 1) === 1 ? 1 : 0]++;
          check(!card.late || g.playedInTier === g.stageTarget - 1, `${label}: finisher before the last slot`);
        }
        if (g.phase === "reveal" && card.kind === "explore") {
          startersDealt.push(card.id);
          check(card.text === card.starter, `${label}: match dealt the question, not the starter`);
        }
        if (g.phase === "close") closeSlots.push(card.slot);
      }
      if (g.phase !== "setup" && g.phase !== "close" && chance(p.stop)) {
        stopped = true; S().endGame();
        check(["close", "over"].includes(S().game.phase), `${label}: stop did not land`);
        continue;
      }
      if (g.phase === "setup") S().advanceSetup();
      else if (g.phase === "choose") {
        const result = surpriseFor(mode) ? S().drawNext()
          : [pick(["truth", "dare"]), "truth", "dare"].some((k) => S().pickKind(k) === "ok") ? "ok" : "empty";
        check(result === "ok", `${label}: nothing to draw at stage ${g.tier}`);
        if (result !== "ok") break;
        // If that kind has run out, another is dealt instead of stalling.
        const stage = stageFor(mode, g.tier);
        const wanted = stage.pattern && kindAt(stage, g.playedInTier);
        if (wanted && available(g, wanted).length)
          check(S().game.current.kind === wanted, `${label}: wrong kind for the slot`);
      } else if (g.phase === "explore") {
        if (mode === "together" && lastIdea && g.cards.some((c) => c.kind === "explore" && Boolean(c.edge) !== Boolean(lastIdea.edge) && !ideasSeen.has(c.id)))
          check(Boolean(lastIdea.edge) !== Boolean(card.edge), `${label}: two ideas of the same kind in a row`);
        lastIdea = card; ideasSeen.add(card.id);
        const answers = ["not-for-me", "not-tonight", "tonight"];
        const [a, b] = chance(p.match) ? ["tonight", "tonight"] : [pick(answers), pick(answers)];
        S().resolveExplore(a, b);
        const yes = a === "tonight" && b === "tonight";
        check(S().game.ideaMatched === yes, `${label}: wrong joint answer`);
        if (yes) matched.push(card.id);
        if (a === "not-for-me" || b === "not-for-me")
          check(useExclusions.getState().excludedCardIds.includes(card.id), `${label}: a no was not kept`);
        S().nextBeat();
      } else if (g.phase === "checkpoint") {
        if (chance(p.stay) && stays < 6) { stays++; S().stayHere(); } else S().goDeeper();
      } else if (g.phase === "reveal") {
        const beats = beatsFor(card, g.turn);
        if (g.beat === 0 && chance(p.swap)) {
          if (S().swapCard() === "ok") {
            check(S().game.current.kind === card.kind, `${label}: swap changed the kind`);
            check(S().game.playedInTier === g.playedInTier, `${label}: swap used a slot`);
            continue;
          }
        }
        if (chance(p.pass)) {
          S().passCard();
          check(S().game.playedInTier === g.playedInTier || S().game.tier !== g.tier, `${label}: pass used a slot`);
          continue;
        }
        if (card.kind === "try") check(beats.at(-1).speaker === other(g.turn), "try: wrong person decides");
        if (g.beat + 1 === beats.length) {
          undressed ||= Boolean(card.strips); photo ||= Boolean(card.photo);
          if (card.kind !== "explore") {
            slots[g.tier] = (slots[g.tier] ?? 0) + 1;
            (turns[g.tier] ??= { him: 0, her: 0 })[g.turn]++;
          }
          if (card.kind === "try") {
            const verdict = pick(["more", "another-time", "not-for-me"]);
            S().resolveTry(verdict);
            if (verdict === "not-for-me")
              check(useExclusions.getState().excludedCardIds.includes(card.id), "try: a no was not kept");
            continue;
          }
        }
        S().nextBeat();
      } else S().nextBeat();
    }
    check(guard < 1500 && S().game.phase === "over", `${label}: night never ended`);
    check(startersDealt.every((id) => matched.includes(id)), `${label}: starter without a match`);
    if (!stopped && !p.pass) check(matched.every((id) => startersDealt.includes(id)), `${label}: a match was lost`);
    check(String(closeSlots) === String(CLOSE_ORDER.filter((s) => closeSlots.includes(s))), `${label}: close out of order`);
    check(closeSlots.includes("body") && closeSlots.includes("want"), `${label}: close is missing its core`);
    check(closeSlots.includes("photos") === photo, `${label}: photo card and close disagree`);
    if (!stopped && !p.pass && !p.stay)
      for (const stage of MODE_RULES[mode].stages) {
        check(slots[stage.tier] === stage.length, `${label}: stage ${stage.tier} ran ${slots[stage.tier]} not ${stage.length}`);
        check(turns[stage.tier].him === turns[stage.tier].her, `${label}: uneven turns`);
      }
  }

  const styles = {
    straight: { swap: 0, pass: 0, stay: 0, stop: 0, match: 0.3 },
    swappy: { swap: 0.5, pass: 0, stay: 0, stop: 0, match: 0.3 },
    lingering: { swap: 0.1, pass: 0, stay: 0.6, stop: 0, match: 1 },
    picky: { swap: 0.3, pass: 0.5, stay: 0.3, stop: 0, match: 0 },
    "all pass": { swap: 0, pass: 1, stay: 0, stop: 0, match: 0 },
    "stops early": { swap: 0.1, pass: 0.1, stay: 0.2, stop: 0.04, match: 0.3 },
  };
  let nights = 0;
  for (const mode of MODE_LIST)
    for (const toy of [true, false])
      for (const style of Object.values(styles))
        for (let i = 0; i < 150; i++) {
          useExclusions.getState().clearAll();
          usePreferences.getState().setToysInHouse(toy);
          night(mode, style);
          check(!S().game.cards.some((c) => c.toy === (toy ? "asks" : "needs")), "toy setting ignored");
          nights++;
        }
  // Exclusions pile up over months. When a kind runs out it deals another.
  useExclusions.getState().clearAll();
  for (let i = 0; i < 60; i++) { night("together", styles.straight); nights++; }

  // Every card must be reachable, or it is dead weight nobody notices.
  for (const mode of MODE_LIST)
    for (const card of poolFor(mode))
      check(dealt.get(mode).has(card.id), `${mode}: ${card.id} is never dealt`);

  console.log(`${nights} nights played. Late Stretch cards that dropped back to an opener: ${stepBack[1]} of ${stepBack[0] + stepBack[1]}.`);
  if (failures.size) {
    process.exitCode = 1;
    for (const [message, count] of failures) console.log(`  FAIL x${count}  ${message}`);
  } else console.log("Sequence holds, and every card is reachable.");
} finally {
  await server.close();
}
