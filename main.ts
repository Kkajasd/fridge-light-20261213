// Your Fridge Light Saw Everything at 3 A.M. — one line, <=160 chars,
// spoken by the fridge light. Judge weighs, in order: (1) funny fridge-light
// line about a 3 a.m. leftover + excuse, (2) leftover named concretely,
// (3) excuse a real person mumbles mid-bite, (4) who gets blamed at
// breakfast (person or pet), (5) final clause turns the line.
//
// Candidates weighed:
// A. "3 a.m., half of Maya's birthday cake, excuse 'just evening it out,'
//    and the cat gets blamed at breakfast — I only shine here; somehow
//    I'm the alibi."
//    Concrete leftover and a pet to blame, but "evening it out" is a
//    well-worn cake excuse and the alibi turn is abstract.
// B. "You ate your brother's labeled meatloaf whispering 'quality
//    control'; he'll blame the dog at breakfast, and I'll blink like I
//    never saw your fork shake."
//    Labeled meatloaf is vivid and the shaking fork is a nice guilty
//    image, but "quality control" is a stock excuse and the blame is
//    second-hand (he'll blame) rather than landing cleanly.
// C. "That's Grandma's rice pudding, 'just one spoon so it doesn't go
//    to waste,' the cat takes breakfast blame, and I get switched off
//    for knowing too much."
//    Sentimental leftover raises the stakes, the excuse is exactly what
//    someone mumbles with the spoon already in hand, and "switched off"
//    is literally what happens to a fridge light — the turn is physical,
//    not just wordplay. Speaker voice could be clearer, though.
// D. "Your sister's tiramisu, 'just leveling the top,' Dad gets blamed
//    at breakfast — I've watched this kitchen all night and I still
//    flinch at the spoon."
//    Good blame target, but "leveling the top" overlaps candidate A's
//    cake excuse and the flinch turn is softer than C's witness angle.
//
// Initial pick: C — strongest excuse + a turn only a fridge light can make.
//
// Revision after re-reading against the criteria: C never says who is
// speaking or that it is 3 a.m., so criterion 1 (fridge light at 3 a.m.)
// leans entirely on the title. Rewrote in first person as the light —
// "I watched you finish ... at 3 a.m." — kept Grandma's rice pudding
// (concrete, sentimental stakes), tightened the excuse to "just one
// spoon so it won't waste" (what is actually mumbled mid-bite), made
// the blame explicit ("the cat gets blamed at breakfast"), and sharpened
// the turn: closing the door literally switches the light off, so the
// eater is not just leaving, they are switching off the witness. A
// longer variant ending "close the door on the witness" ran 168 chars
// and broke the gate; this cut lands at 154.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I watched you finish Grandma's rice pudding at 3 a.m. — 'just one spoon so it won't waste' — the cat gets blamed at breakfast; you switch off the witness.";

const chars = [...line].length;
const words = line.trim().split(/\s+/).length;
if (chars < 1 || chars > 160 || line.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars (need 1-160)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote /output/entry.txt: ${chars} chars, ${words} words`);
console.log(line);
