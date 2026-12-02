import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "SIGNPOST: you are the tutorial signpost, dodging the hero's sword while teaching him to parry the blow that kills you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
