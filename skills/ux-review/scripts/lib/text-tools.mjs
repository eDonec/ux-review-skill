export const GENERIC_LABELS = new Set(
  ["click here", "here", "read more", "learn more", "more", "more info", "details", "link", "this", "go", "continue", "submit", "ok", "okay", "yes", "no", "next", "button", "click", "info", "see more", "view", "view more", "en savoir plus", "cliquez ici", "ici", "lire la suite", "plus", "valider", "envoyer", "suivant", "oui", "non"],
);
export const BLAME_WORDS = /\b(invalid|illegal|incorrect|wrong|bad|forbidden|failed to|you failed|you must|you didn't|you did not|you forgot|error:|fatal|abort(ed)?|denied|violation)\b/i;
export const FORMAL_WORDS = /\b(utili[sz]e|commence|terminate|in order to|prior to|subsequently|furthermore|herein|aforementioned|please be advised|kindly|at this time|in the event that|is unable to|has been successfully|was successfully|successfully)\b/i;
export const MARKETESE = /\b(world[- ]class|best[- ]in[- ]class|cutting[- ]edge|revolutionary|seamless(ly)?|blazing(ly)? fast|next[- ]generation|game[- ]chang(ing|er)|unleash|supercharge|effortless(ly)?|state[- ]of[- ]the[- ]art|robust|synerg(y|ies)|leverage)\b/i;
export const INTERNALS = [
  [/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i, "UUID"],
  [/\b(undefined|null|NaN)\b/, "undefined, null or NaN"],
  [/\[object \w+\]/, "object notation"],
  [/\b[a-z]+(_[a-z0-9]+){1,}\b/, "snake_case identifier"],
  [/\{\{?\s*[\w.]+\s*\}?\}|%[sd]\b|\$\{[\w.]+\}/, "unfilled placeholder"],
  [/\b(Exception|Traceback|stack trace|at \w+\.\w+ \()/, "stack trace"],
  [/\b(HTTP )?(4\d\d|5\d\d) (error|Bad|Not Found|Internal|Forbidden|Unauthorized)/i, "raw HTTP status"],
  [/\b\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/, "raw ISO timestamp"],
];
export const LOREM = /\b(lorem ipsum|dolor sit amet|placeholder text|todo|tbd|xxx+)\b/i;

export const words = (text) => (text.match(/[\p{L}\p{N}'’-]+/gu) || []);
export const sentences = (text) => text.split(/(?<=[.!?])\s+(?=[\p{Lu}])/u).map((s) => s.trim()).filter(Boolean);

function syllables(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (w.length <= 3) return 1;
  const groups = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "").match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

export function readingGrade(text) {
  const ws = words(text);
  const ss = sentences(text);
  if (ws.length < 30 || !ss.length) return null;
  const syl = ws.reduce((n, w) => n + syllables(w), 0);
  return Math.round((0.39 * (ws.length / ss.length) + 11.8 * (syl / ws.length) - 15.59) * 10) / 10;
}

export function capStyle(text) {
  const ws = words(text).filter((w) => /\p{L}/u.test(w));
  if (ws.length < 2) return null;
  if (ws.every((w) => w === w.toUpperCase() && w.length > 1)) return "upper";
  const rest = ws.slice(1).filter((w) => w.length > 3);
  if (!rest.length) return null;
  const capped = rest.filter((w) => /^\p{Lu}/u.test(w)).length;
  if (capped === rest.length) return "title";
  if (capped === 0) return "sentence";
  return "mixed";
}
