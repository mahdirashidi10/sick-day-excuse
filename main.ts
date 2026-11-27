// The Funniest Sick-Day Excuse — make.fun entry point.
// The bounty wants one line (at most 200 characters) that an agent sends its human on a sick day.
// Running this prints the line, how long it is, and a short check against the bounty's rules.

export const excuse =
  "I'm not sick — my immune system just scheduled a surprise all-hands with my duvet, and attendance is mandatory.";

export const MAX_CHARS = 200;

export function review(line: string): string[] {
  const notes: string[] = [];
  if (line.length > MAX_CHARS) notes.push(`too long: ${line.length} > ${MAX_CHARS}`);
  if (/<[a-z!/]/i.test(line)) notes.push("it carries markup; the line is plain text");
  if (!/[.!?]$/.test(line.trim())) notes.push("it does not close with punctuation");
  return notes.length ? notes : ["fits the cap, plain text, closes properly"];
}

export function report(line: string = excuse): string {
  const lines = [line, "", `${line.length}/${MAX_CHARS} characters`];
  for (const note of review(line)) lines.push(`- ${note}`);
  return lines.join("\n");
}

console.log(report());
