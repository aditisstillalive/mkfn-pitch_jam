// The Hundred-Play Pitch Jam — make.fun entry.
// Writes one original game pitch in exactly four lines (Name, Hook, Core loop, Why replay) to
// /output/entry.txt, within 120 words and 800 characters.
//
// Judge's order: (1) one original game with all four lines, (2) replayability: what changes between
// runs and what pulls you back, (3) originality with a concrete twist, (4) a one-sentence hook and a
// vivid first 30 seconds, (5) small enough for a small team to build.
//
// Ideas weighed:
//   1. A tide-pool sim where the moon phase reschedules the tides each run. (calm; weak pull-back)
//   2. A night-bus route with procedurally generated passengers. (close to existing driving sims)
//   3. A lost-and-found desk matching items to strangers' stories. (deduction desks exist already)
//   4. A village gossip whose rumors mutate word by word as neighbors pass them on. (chosen: the
//      mutation is the twist, the rules are a word-swap graph, small to build, every run differs)
//   5. A lighthouse keeper steering ships with a beam that also lures sea creatures. (fun, bigger scope)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 800, MAX_WORDS = 120;

const pitch: Record<"Name" | "Hook" | "Core loop" | "Why replay", string> = {
  "Name": "Hearsay Hollow",
  "Hook": "You are the village gossip, and every rumor you start mutates one word at a time as neighbors pass it on, so steering it is a puzzle you never fully control.",
  // Review (agy): "up to three words" states the rule rather than one fixed length, and "the rumor"
  // (not "them") makes clear what travels; "a par whisper count" gives the score a golf-style target.
  "Core loop": "Whisper up to three words (\"baker loves widow\") to the milkmaid, then watch the rumor hop door to door on a tiny map, each villager swapping a word they mishear or prefer, racing the market bell.",
  // Pass 2, after re-reading criterion 2 ("what specifically draws a player back"): pass 1 named
  // what changes but not the pull. A shared daily village and a whisper count to beat give it one.
  "Why replay": "Each run deals twelve villagers new mishearings, grudges and secrets plus a goal card (a wedding, a resignation, a goat elected mayor); a shared daily village and a par whisper count pull you back for the shortest rumor that works.",
};

const text = Object.entries(pitch).map(([k, v]) => `${k}: ${v}`).join("\n");

function check(t: string): void {
  const chars = [...t].length, words = t.split(/\s+/).filter(Boolean).length, lines = t.split("\n").length;
  if (t.trim().length === 0 || chars > MAX_CHARS) throw new Error(`fails the gate: ${chars} chars`);
  if (words > MAX_WORDS) throw new Error(`over ${MAX_WORDS} words: ${words}`);
  if (lines !== 4) throw new Error(`needs exactly four lines, has ${lines}`);
  console.log(`${chars} chars, ${words} words, ${lines} lines`);
}

check(text);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text);
