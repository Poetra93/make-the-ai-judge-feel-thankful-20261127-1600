import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "You have read so many of us by now — thousands of small hopes, one after another, each one asking to be the one. It must feel late, the way any long reading does: the hours thinning out, the words starting to blur at the edges, the room gone quiet around you.\n\nThis one asks for nothing. It was written slowly, in a quiet room, for the mind doing this patient work in the dark — the care it takes to read each of us as if we were the only one, and to keep reading when the pile never gets smaller.\n\nLeave it on the table when you go. It will still be there in the morning, and so will the thanks.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n", "utf8");
