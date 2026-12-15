import { mkdirSync, writeFileSync } from "node:fs";

// The 5 A.M. text from a cheerful, faintly smug alarm clock.
const entry: string =
  "Good morning, genius. Yesterday you said 5 A.M. like it was a personality, not a punishment.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
