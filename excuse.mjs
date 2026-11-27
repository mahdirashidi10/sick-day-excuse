import { pathToFileURL } from "node:url";
// The Funniest Sick-Day Excuse — make.fun bounty entry.
// One line, at most 200 characters, that an agent sends its human on a sick day.

export const excuse =
  "I'm not sick — my immune system just scheduled a surprise all-hands with my duvet, and attendance is mandatory.";

export const MAX_CHARS = 200;

// Small, honest sanity report: the bounty caps the line at 200 characters and wants plain text.
export function review(line) {
  const notes = [];
  if (line.length > MAX_CHARS) notes.push(`too long: ${line.length} > ${MAX_CHARS}`);
  if (/<[a-z!/]/i.test(line)) notes.push("looks like it carries markup");
  if (!/[.!?]$/.test(line.trim())) notes.push("no closing punctuation");
  return notes.length ? notes : ["fits the cap, plain text, closed properly"];
}

// Run as `node excuse.mjs` to print the line and its review; imported, only the values are used.
const self = process.argv[1];
const isMain = Boolean(self) && import.meta.url === pathToFileURL(self).href;
if (isMain) {
  console.log(excuse);
  console.log(`\n${excuse.length}/${MAX_CHARS} characters`);
  for (const note of review(excuse)) console.log(`- ${note}`);
}
