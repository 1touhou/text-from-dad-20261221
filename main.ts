// Text From Dad — one line, 1-160 chars, written to entry.txt.
//
// Drafts considered:
// 1. "Proud of you. Also your car insurance went up, so congratulations on paying that now. -Dad"
//    Pros: warm-then-blunt dad pivot, sign-off is authentic, punchline last.
//    Cons: car-insurance-as-adulthood is a well-worn angle; two beats compete.
// 2. "I saw your post. Nice. Now delete the one where you're holding a beer at work. Your boss has Google too."
//    Pros: dad-surveillance plus unsolicited advice; "your boss has Google too" is fresh.
//    Cons: reads a touch written-for-the-internet; needs the kid's post as setup.
// 3. "Congrats on the promotion. Now you can afford to lose to me at golf like a grown man. Saturday 7am. Don't be late."
//    Pros: competitive dad, specific tee time feels real, orders instead of asking.
//    Cons: golf dad is a familiar type; the joke softens into an invitation.
// 4. "I was in the garage. I'm always in the garage. Come by Sunday and bring back the good wrench you borrowed in 2021. - Dad"
//    Pros: ignores whatever the kid said entirely, long-memory grievance, sign-off.
//    Cons: no explicit joke word; relies on specificity and deadpan timing.
//
// First version shipped: draft 1 (the insurance line), run and read back
// from entry.txt. Revision: promoted draft 4. Reading draft 1 back, the
// proud/congratulations setup explains its own joke and the insurance
// angle is familiar. Draft 4 is funnier because it ignores whatever the
// kid actually said, repeats the garage deadpan, and saves the specific
// dad-ledger grievance — the good wrench, borrowed in 2021 — for last,
// with the "- Dad" sign-off a real dad adds to a text he already sent
// from his own phone.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I was in the garage. I'm always in the garage. Come by Sunday and bring back the good wrench you borrowed in 2021. - Dad";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 chars, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  if (!/^[\x20-\x7E]+$/.test(line)) {
    throw new Error("line must be printable ASCII only");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing spaces");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== LINE + "\n") {
  throw new Error("read-back verification failed");
}

console.log(`${LINE.length} chars`);
console.log(LINE);
