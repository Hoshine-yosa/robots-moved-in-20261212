import { mkdirSync, writeFileSync } from "node:fs";

// The appliances hold the meetings now; I just live here.
const joke =
  "The vacuum schedules family meetings, the fridge vetoes my midnight snacks, and I'm now the only one at home who asks permission to use the couch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
