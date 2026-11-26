// The Meeting That Should Have Been an Email.
// Writes one line, at most 200 characters: a single joke about a meeting
// that should have been an email. Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The email was too important for email, so we read it aloud in a meeting.";

// One line, no trailing newline: a naive split on "\n" must still see
// exactly one line, and the gate counts characters, so nothing extra ships.
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
} catch {
  // Fallback when /output is not writable: write next to the program.
  mkdirSync("out", { recursive: true });
  writeFileSync(join("out", "entry.txt"), JOKE, "utf8");
}
