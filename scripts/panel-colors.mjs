import fs from "node:fs";
const file = "components/auth-layout.tsx";
let s = fs.readFileSync(file, "utf8");
const edits = [
  ["bg-gradient-to-br from-violet-600 via-violet-600 to-indigo-700", "bg-gradient-to-br from-violet-700 via-purple-700 to-indigo-900"],
  ["absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10", "absolute -right-24 -top-24 h-96 w-96 rounded-full bg-fuchsia-400/40 blur-3xl"],
  ["absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-white/5", "absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-sky-400/30 blur-3xl"],
  ["h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20", "h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-violet-600 shadow-lg shadow-violet-950/30"],
];
let changed = 0;
for (const [from, to] of edits) {
  if (s.includes(from)) { s = s.replace(from, to); changed++; }
}
fs.writeFileSync(file, s);
console.log(changed ? `Done: ${changed} changes made` : "Already updated, nothing to change");