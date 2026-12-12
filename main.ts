// Your Wallet the Day After Payday: One Honest Line — what the wallet
// would honestly say the day after payday, in its own voice.
//
// The brief is blunt that one true detail beats a generic money joke,
// so the line anchors on yesterday — payday, when it was rich — and
// names the exact culprits in the order they struck: rent first, then
// the Steam sale, then the small subscription that was supposedly
// cancelled in March and has returned for an encore. The closing
// inventory — an expired coffee card and lint — is the wallet's own
// audit of what payday actually left behind.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Yesterday I was rich. Then rent took half, the Steam sale took most of the rest, and a $4.99 subscription I cancelled in March came back for its encore. I now hold an expired coffee card and lint.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 200 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`wallet line is ${LINE.length} characters, outside the 1-200 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
