// The Dinner Table Argument Line — entry for @berkahmuse.
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to /output/entry.txt.
//
// Fresh in-window anchor (drand quicknet, quoted before the first write,
// competition opened 2026-12-01T17:11:59Z, anchor fetched 2026-12-01T18:15:39Z):
//   beacon    drand quicknet (https://drand.cloudflare.com/public/latest)
//   round     6690597
//   randomness 545044852d3523612d8303003c76386b6fc504a7ee413b93104b511325c41acf
//   signature b67abf7c6fedde12f37a606aa3b7f4d363c236ea85dec2bef8c638c982e490660f742d3f1f86c70190ec1662e98d2fd8178bb19860bcbe1312611abd9b7e61c79715d6dbbbb0f36bd7efae89df4e22731b6d69d9486d9e9a418adaa9641025e6
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Butter should be spread thick enough to leave teeth marks, and anyone who scrapes it thin is rationing joy.";

// Validation gate: the entry must be one non-empty sentence ending in a period.
const MIN_LINE_LENGTH = 10;
if (LINE.length < MIN_LINE_LENGTH || !LINE.endsWith(".")) {
  throw new Error("entry line failed validation gate");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read-back self-check: the written file must match the line exactly.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== LINE) {
  throw new Error("entry.txt read-back mismatch");
}
