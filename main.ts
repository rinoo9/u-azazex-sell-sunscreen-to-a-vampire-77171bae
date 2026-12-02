import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Vampire, your calendar's been empty since 1624 because the sun owns your afternoons — SPF 100 buys them back: one bottle, daylight included.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
