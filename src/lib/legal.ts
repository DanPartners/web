/**
 * How /privacy/ and /terms/ hold their words (DAN-285): numbered or named
 * parts, each with paragraphs and lists in both languages. A link is written
 * [words](address), and src/components/legal-page.tsx draws it.
 */
export type Words = { en: string; zh: string };

/** A paragraph, a list, or the switch that stops this browser's visits being counted. */
export type LegalBlock = Words | { list: Words[] } | { visitChoice: true };

export type LegalPart = {
  /** Its place on the page, as in /privacy/#order. Other sites link to these, so an id is never renamed. */
  id: string;
  title: Words;
  blocks: LegalBlock[];
};

/** Every piece of copy in the parts, titles and list items too. */
export function legalWords(parts: readonly LegalPart[]): Words[] {
  return parts.flatMap((part) => [
    part.title,
    ...part.blocks.flatMap((block) => ("list" in block ? block.list : "visitChoice" in block ? [] : [block])),
  ]);
}

/** The words cut at their links, in order: plain text, or a link's words and address. */
export function cutAtLinks(text: string): (string | { words: string; href: string })[] {
  const pieces: (string | { words: string; href: string })[] = [];
  let from = 0;
  for (const link of text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    if (link.index > from) pieces.push(text.slice(from, link.index));
    pieces.push({ words: link[1], href: link[2] });
    from = link.index + link[0].length;
  }
  if (from < text.length) pieces.push(text.slice(from));
  return pieces;
}
