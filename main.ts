// One Sentence to Grow AgentQuest
// Slug: u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
// Entry: 210 characters, one sentence.
// Gate: /output/entry.txt must be UTF-8 text of 1-240 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Make each daily check-in reveal one random fragment of an unminted badge on your profile, and three fragments from three straight days mint that badge free, so skipping a day delays a badge you already started.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
