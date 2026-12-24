import { buildDeck, type RawCard } from "@/lib/cards";

/**
 * EXPLORATION SUPPLEMENT
 *
 * An `explore` card asks a yes/no idea and is answered privately. Only a match
 * is ever shown. A joint "tonight" deals the card's own `starter`: a small,
 * safe first version of that exact idea.
 *
 * Every explore card must therefore be a real yes/no idea with a starter.
 * Open questions belong here as truths, where they are simply answered.
 */

const RAW: RawCard[] = [
  // ─── TIER 0 · adds to heat setup ──────────────────────────────────
  {
    kind: "setup", audience: "both", tier: 0,
    text: "Anything marked NOT FOR ME is gone. You don't have to remember which.",
  },

  // ─── TIER 2 · EXPLORE · what we already do, dialed ────────────────
  {
    kind: "truth", audience: "both", tier: 2,
    text: "Praise or filth? Which one gets you there? Answer honestly, not the one you've been performing.",
    followUp: "Ask them for one line they'd want said, in the exact words.",
  },
  {
    kind: "truth", audience: "both", tier: 2,
    text: "Throat, waiting, spanking, begging. Which do you want harder? Which softer?",
  },
  {
    kind: "truth", audience: "both", tier: 2,
    text: "When you're told to wait, what's happening in your head? Is the waiting the good part, or the price of the good part?",
  },
  {
    kind: "truth", audience: "both", tier: 2,
    text: "Is there something we do that you go along with more than you want? It comes off the list tonight.",
    followUp: "Thank them, and don't ask them to justify it. Not tonight, not tomorrow.",
  },
  {
    kind: "truth", audience: "both", tier: 2,
    text: "What's the difference for you between being taken and being served? Which one have we been doing more of?",
  },

  // ─── TIER 2 · EXPLORE · adjacent territory ────────────────────────
  {
    kind: "explore", audience: "both", tier: 2,
    starter: "Agree on one small rule that lasts until breakfast. Either of you can end it with a word.",
    edge: true, text: "A rule that outlives tonight: something you have to do, or aren't allowed to do, until tomorrow morning. Interesting or not?",
  },
  {
    kind: "explore", audience: "both", tier: 2,
    starter: "Pick a night this week. Write the first line of the message you'll send that morning, and read it out loud.",
    text: "Being told in the morning what's happening that night, and carrying it around all day. Yes or no?",
  },
  {
    kind: "explore", audience: "both", tier: 2,
    starter: "Agree on a tap that means stop: two taps, anywhere. Then blindfold and headphones for three minutes, gentle touch only.",
    edge: true, text: "Earplugs or headphones on top of the blindfold — you can't hear me either. Hot or too much?",
  },
  {
    kind: "explore", audience: "both", tier: 2,
    starter: "You've never met. One of you starts the conversation. Stay in it for five minutes, and either of you can drop it by using a real name.",
    edge: true, text: "Playing other people. Strangers who just met, a scene we stay inside. Hot or embarrassing?",
  },
  {
    kind: "explore", audience: "both", tier: 2,
    starter: "Say your stop word again first, because \"no\" is part of this game. Then two minutes of play wrestling, clothes or no clothes. Check in after.",
    edge: true, text: "Resisting on purpose — you fight it, you're not supposed to win. Does that do anything for either of you?",
  },
  {
    kind: "explore", audience: "both", tier: 2,
    starter: "Point to one spot where a mark is fine. One bite or one long kiss there, nowhere else.",
    edge: true, text: "Marks that are still there in the morning. Where's the line — nowhere, somewhere covered, anywhere?",
  },
  {
    kind: "truth", audience: "both", tier: 2,
    toy: "asks", text: "If there were a toy for her in the house, would you want it? What appeals, or doesn't?",
    followUp: "If you're both curious, choose it together another day.",
  },
  {
    kind: "truth", audience: "both", tier: 2,
    toy: "needs", text: "Her toy: him running it, or her running it while he watches? Which do you like better, and why?",
  },
  {
    kind: "explore", audience: "both", tier: 2,
    starter: "Swap for ten minutes. Whoever usually follows gives three instructions. The other one follows them.",
    edge: true, text: "The roles swapped for one night — whoever usually gives the instruction takes it instead. Curious, or not for you?",
  },

  // ─── TIER 3 · the negotiation that happens right before ───────────
  {
    kind: "dare", audience: "both", tier: 3,
    text: "Both of you: name the tell you'd want noticed before you had to say the word.",
  },
  {
    kind: "dare", audience: "both", tier: 3,
    text: "Each name something you'd like to try slowly tonight. Pick one together, and do only the first ten percent.",
  },
  {
    kind: "dare", audience: "him", tier: 3,
    text: "Ask her to rate it out loud while it's happening — more, same, or stop. Change what you're doing on the answer, every time.",
  },
  {
    kind: "dare", audience: "her", tier: 3,
    text: "Tell him what to do next, in detail, while he's already doing something else. He switches on your word.",
  },

  // ─── TIER 3 · COOLDOWN ────────────────────────────────────────────
  // Dealt automatically, never picked. See COOLDOWN_EVERY in cards.ts.
  // These are the landing between intense cards, not the end of the night.
  { kind: "cooldown", audience: "both", tier: 3, text: "Two minutes holding each other. No talking, no moving on yet." },
  { kind: "cooldown", audience: "him", tier: 3, text: "Hold her face, look at her, and tell her she did well. Be specific about what." },
  { kind: "cooldown", audience: "him", tier: 3, text: "Ask her what felt best. Wait for the real answer — don't fill the silence." },
  { kind: "cooldown", audience: "her", tier: 3, text: "Rest your head on him and just breathe for a minute. He doesn't get to do anything with that." },
  { kind: "cooldown", audience: "him", tier: 3, text: "Water, then hands on her, nothing asked of her for sixty seconds." },
  { kind: "cooldown", audience: "her", tier: 3, text: "Tell him one thing from the last few minutes you want again." },
  { kind: "cooldown", audience: "both", tier: 3, text: "Look at each other for thirty seconds before anything else happens." },

  // ─── TIER 4 · CLOSE · intensity-specific ──────────────────────────
  {
    kind: "close", slot: "body", audience: "both", tier: 5,
    text: "Water, blanket, ten minutes of nothing. Whoever was running it gets looked after too.",
  },
  {
    kind: "close", slot: "check", audience: "both", tier: 5,
    text: "One thing that worked, one that didn't. Both of you. Two sentences each.",
  },
  {
    kind: "close", slot: "check", audience: "both", tier: 5,
    text: "Anything tonight that turned out not to be for you? Say it now. It's gone.",
  },
  {
    kind: "close", slot: "check", audience: "both", tier: 5,
    text: "If the words were rough tonight, say the true version now.",
  },
  {
    kind: "close", slot: "check", audience: "both", tier: 5,
    text: "Set a reminder for tomorrow night to ask how this sat. Tomorrow's answer is different from tonight's.",
  },
];

export const EXPLORATION_DECK = buildDeck(RAW, "explore");
