import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the neighbour's dog steals a shoe, so the owner gives chase
// down the street wearing just one sock — and the dog still wins.
const LINE =
  "My neighbour's dog stole my shoe and I chased him down the street in one sock \u2014 he won.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
