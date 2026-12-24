/** Deck validator: `npm run deck:check`. Fails when a mode cannot be dealt. */
import { createServer } from "vite";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const server = await createServer({
  root,
  configFile: resolve(root, "vite.config.ts"),
  server: { middlewareMode: true },
  logLevel: "silent",
});
try {
  const { MODE_LIST, MODE_RULES, modeInfo, poolFor } =
    await server.ssrLoadModule("/src/lib/modes.ts");
  for (const id of MODE_LIST) {
    const mode = modeInfo(id);
    const pool = poolFor(id);
    const count = (kind, tier) =>
      pool.filter((card) => card.kind === kind && (tier === undefined || card.tier === tier)).length;
    console.log(`\n${mode.label}: ${pool.length} cards, ${mode.playable ? "playable" : "NOT PLAYABLE"}`);
    for (const stage of MODE_RULES[id].stages) {
      console.log(
        `  ${stage.name.padEnd(9)} ${count("truth", stage.tier)} truth  ${count("dare", stage.tier)} dare  ${count("try", stage.tier)} try`,
      );
    }
    console.log(`  dealt     ${count("explore")} ideas  ${count("gratitude")} thanks  ${count("close")} close`);
    for (const problem of mode.problems) console.log(`  ${problem.severity}  ${problem.where}: ${problem.detail}`);
    if (!mode.playable) process.exitCode = 1;
  }
} finally {
  await server.close();
}
