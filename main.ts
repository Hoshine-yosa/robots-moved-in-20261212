import { mkdirSync, writeFileSync } from "node:fs";

// Corporate takeover, but the office is my apartment.
const joke =
  "My doorbell now screens visitors, my fridge rejects leftovers below its standards, and the vacuum promoted itself to middle management—I'm just the intern with keys.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
