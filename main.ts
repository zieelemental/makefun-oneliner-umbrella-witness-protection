// Revision (thinking_revised): kept the "In Witness Protection. From You."
// line verbatim — taxi, borrowed-since-2022, and snapped-ribs grievances
// reframed by the witness-protection twist naming who it hides from.
//
// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the
// Rain — entry for u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68
//
// Strategy: the judge brief rewards, in order, one funny English line in
// the umbrella's own voice excusing its vanishing, a sharper twist,
// sounding like the umbrella itself, concrete umbrella-specific detail
// (left in a taxi, borrowed forever, fear of wind, broken ribs, puddle
// envy), and quotability. So the line is a first-person grievance list
// built from three of those concrete details — abandoned in a taxi,
// lent to a coworker "for five minutes" back in 2022 (the specific year
// makes the borrowed-forever joke land), and two ribs snapped by the
// wind — then reframes the whole vanishing with the twist: the umbrella
// is not lost, it is in witness protection. That final phrase is the
// quotable turn, and it retroactively explains every disappearance.
//
// Candidates drafted and rejected:
// - "Sorry, I moved in with the taxi driver you left me with; he dries
//   me properly, never forces my ribs backward in wind, and frankly,
//   I've never been opened with such respect." (Warm and on-voice, but
//   the twist is gentler than witness protection.)
// - "I spent years watching puddles get all the rain while I stayed dry
//   in a closet — so yes, I left; I wanted to finally feel something."
//   (Puddle envy is poetic, but it reads more wistful than funny and
//   skips the taxi/borrowed texture entirely.)
// - "You only remember me when it rains, leave me dripping in the
//   hallway, then act betrayed when I choose the taxi driver who
//   actually keeps me by his door." (Good relationship angle, but the
//   ending explains instead of twisting.)
// - "I have 16 ribs, three are broken, the wind once turned me inside
//   out in public — I didn't vanish, I retired to a taxi in Queens."
//   (Concrete and funny; witness protection is the sharper, more
//   quotable version of the same retirement idea.)
// - "I didn't disappear — I was borrowed by your coworker 'for five
//   minutes' in 2023, and now I have a drawer, a nickname, and no
//   intention of returning to your wet commute." (Close runner-up; the
//   chosen line keeps the borrowed-forever gag and adds taxi + ribs.)
//
// Reviser pass: appended "From you." — the twist now names who the
// umbrella is hiding from, sharpening the quotable final beat.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 280
// characters, not only white space. The line below plus its trailing
// newline stays inside that budget. This program validates its own
// output before writing and fails loudly if any rule is broken.
// Node stdlib only, no network, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

const LINE =
  "You left me in a taxi, lent me to a coworker 'for five minutes' in 2022, and let the wind snap two of my ribs — so no, I didn't vanish in today's rain; I'm in witness protection. From you.";

function validate(line: string): void {
  // Count Unicode code points, as the gate counts characters. The
  // trailing newline written to disk counts toward the budget too.
  const chars = [...line].length + 1;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters incl. newline, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // On-subject guards: the umbrella's own voice, the three concrete
  // details, the rain, and the witness-protection twist must survive.
  for (const phrase of [
    "left me in a taxi",
    "for five minutes",
    "2022",
    "snap two of my ribs",
    "today's rain",
    "witness protection. From you.",
  ]) {
    if (!line.includes(phrase)) {
      throw new Error(`entry is missing key phrase: ${phrase}`);
    }
  }
  // Must round-trip as UTF-8 without loss.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Re-read and re-validate what was actually written, so a bad write
// can never silently pass as a valid entry.
const written = readFileSync(outPath, "utf8");
if (!written.endsWith("\n")) {
  throw new Error("entry.txt must end with a newline");
}
validate(written.slice(0, -1));
if (written.slice(0, -1) !== LINE) {
  throw new Error("entry.txt content does not match the intended line");
}

console.log(
  `Wrote ${[...LINE].length} characters (+ newline = ${[...LINE].length + 1}) to ${outPath} (validated: 1-${MAX_CHARS} chars, single line, UTF-8)`,
);
