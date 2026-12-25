/** Words that belong to the number before them. A line never ends between the two. */
const UNITS = "days?|weeks?|months?|minutes?|hours?|orders?|tables?|items?|people|characters|am|pm";

/**
 * Sets English copy as type (DAN-287). Copy is typed with the keys of a keyboard,
 * and this puts in the marks of a printed page: the apostrophe and the quotes, the
 * dash between two numbers, one mark for three dots, and a space that holds a
 * number and its unit on one line. L does it for every piece of copy, so nobody
 * has to remember.
 */
export function typeset(text: string): string {
  return text
    .replace(/(^|[\s([{“])"(?=\S)/g, "$1“")
    .replace(/"/g, "”")
    .replace(/(^|[\s([{“])'(?=[A-Za-z])/g, "$1‘")
    .replace(/'/g, "’")
    .replace(/\.{3}/g, "…")
    .replace(/(\d)-(?=\d)/g, "$1–")
    .replace(new RegExp(`(\\d) (?=(?:${UNITS})\\b)`, "g"), "$1\u00a0");
}
