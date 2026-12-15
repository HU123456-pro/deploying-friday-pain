// Friday deploy pain, in one line.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I deployed on Friday so the bug could have the weekend to meet the whole team before I did.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
