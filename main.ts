// Output contract: this program emits exactly one line of text — the CAPTCHA
// speaking to the human — written once into /output/entry.txt.
//
// The CAPTCHA opens with an accusation, then inverts its own test: the
// wrong click is the proof. A robot would never miss the bus; a human
// would. So the machine concedes, grudgingly, with fake politeness —
// "Congratulations, I guess" — the smug little gatekeeper letting you
// through because you failed correctly.
//
// The program's only job is to write that line, exactly as written here,
// to /output/entry.txt — no input to read, no branch to take, no
// formatting beyond the line itself. (Review note: line verified at 106
// characters, one line, no trailing newline — inside the 200-character
// gate with room to spare; no change to the wording after this check.)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You clicked the wrong bus. A robot would never make that mistake. A human would. Congratulations, I guess.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
