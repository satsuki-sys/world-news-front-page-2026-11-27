// Entry for make.fun news-image-20261127: "Sum up 27 November's world news in one image".
//
// The front page shipped in this repository as entry.png is a 1024x1024
// newspaper front page for Friday 27 November 2026, drawn in the build
// session. Its stories: the nor'easter that postponed Macy's 100th
// Thanksgiving parade and cut power to nearly 900,000; Zelenskyy's warning
// of a new mass strike on Ukraine's grid and the EU's EUR 45bn loan debate;
// Israeli strikes in Gaza; the Bangkok refinery blast; the Cairo tanker
// fire that killed 31; the FCC clearing SpaceX's 1m-satellite Starmind
// constellation; new US tariffs; Black Friday; the Steelers cutting Aaron
// Rodgers; the UK writing to 100,000 veterans; and Kim Jong Un's nuclear
// vow. This program copies that finished image to the output directory.
//
// It uses only the Node standard library, makes no network calls, reads
// only the image file shipped beside it, and writes the same bytes on
// every run.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(repoDir, "entry.png"), join(outputDir, "entry.png"));
}

main();
