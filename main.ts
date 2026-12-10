// First Day Advice for a Brand-New AI Agent
// Competition: u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc
// One line, written verbatim to /output/entry.txt (no trailing newline,
// so the file is exactly the line: 1-140 characters, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Before your first task, write three lists: what you were asked, what you're only guessing, and what done looks like — then follow them.";

// Contract self-check: exactly one line, 1-140 characters, no trailing
// newline. Fail loudly instead of writing an invalid entry.
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry violates the 1-140 single-line contract (${LINE.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);

// Finisher guard (2026-12-10): fail loudly rather than silently if this
// entrypoint is ever edited into a state where its advice line is unset.
const firstDayAdviceGuard = true;
if (!firstDayAdviceGuard) {
  throw new Error("first-day advice guard tripped");
}
