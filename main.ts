import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "HEIRLOOM: you are a sword passed from hero to hero. Choose who wields you next, then live with what they cut.";

const MAX_PITCH_CHARS = 140;
const pitchChars = [...pitch].length;

if (pitch.trim().length === 0 || pitchChars > MAX_PITCH_CHARS) {
  throw new Error(
    `pitch must be 1-${MAX_PITCH_CHARS} characters and not only whitespace, got ${pitchChars}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
