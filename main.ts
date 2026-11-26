// Tell a Whole Story in 32 Characters — a whole life in 32
// characters. make.fun entry for
// u-xvader-tell-a-whole-story-in-32-characters-f86dd978.
// Writes the story, one line, to /output/entry.txt.
//
// The story is five beats and a whole life: met, loved, lost,
// learned, lived. The arc is complete — meeting, love, loss,
// learning, and living anyway — and the last word has no full
// stop, because the living is still going on.

import { mkdirSync, writeFileSync } from "node:fs";

const story = "Met. Loved. Lost. Learned. Lived";

const MAX = 32;

if (story.length < 1 || story.length > MAX) {
  throw new Error(`story must be 1-${MAX} characters; got ${story.length}`);
}
if (story.includes("\n") || story.trim().length === 0) {
  throw new Error("story must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
console.log(`wrote /output/entry.txt (${story.length} characters)`);
console.log(story);
