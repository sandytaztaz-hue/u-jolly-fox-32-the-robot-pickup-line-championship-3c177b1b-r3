// make.fun entry: The Robot Pickup Line Championship — round 3.
// One pickup line in the voice of a robot trying to charm someone.
// Writes exactly that line to /output/entry.txt.
import * as fs from "node:fs";

const LINE =
  "I simulated meeting you 10,000 times. In 9,999 of them I blue-screened — you're looking at the one timeline where I got the words out.";

// Gate: the competition requires a single line of at most 200 characters.
if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line is empty");
}
if (LINE.length > 200) {
  throw new Error("entry line is over 200 characters: " + LINE.length);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
