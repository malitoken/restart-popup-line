// Honest restart-popup one-liner entry writer.
// Why this line works: the popup confesses it counted every snooze and
// picked the worst minute on purpose — unsaved deck, unmuted call, sentence
// half-finished — then the fake second button admits the choice was theatre,
// which is the part every user already suspected but no popup ever said.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const popupLine =
  "Restart required: after 47 'Remind me tomorrows,' I chose the exact minute your deck was unsaved, your call unmuted, and your best sentence unfinished. [Restart now] [Pretend this is a choice]";
const popupLimit = 199;

// The gate counts characters, so spread into code points before measuring.
const popupCount = [...popupLine].length;
if (popupCount < 1 || popupCount > popupLimit) {
  throw new Error(
    `popup line has ${popupCount} code points, outside 1..${popupLimit}`,
  );
}
if (popupLine.includes("\n") || popupLine.includes("\r")) {
  throw new Error("popup line must stay on one line, no line breaks allowed");
}
// A popup made only of spaces would interrupt nobody, which defeats it.
if (popupLine.trim() === "") {
  throw new Error("popup line is whitespace-only; a blank popup fools no one");
}

const popupOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(popupOutDir, { recursive: true });
const popupEntryPath = join(popupOutDir, "entry.txt");
writeFileSync(popupEntryPath, popupLine, "utf8");
chmodSync(popupEntryPath, 0o644);
console.log(`${popupLine} (${popupCount}/${popupLimit} characters)`);
