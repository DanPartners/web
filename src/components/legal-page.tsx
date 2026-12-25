import Link from "next/link";
import { Fragment } from "react";
import { VisitChoice } from "@/components/count-visits";
import { L } from "@/components/l";
import { SectionHead, SiteShell, section, wrap } from "@/components/site-frame";
import { cutAtLinks, type LegalBlock, type LegalPart, type Words } from "@/lib/legal";
import { typeset } from "@/lib/typeset";

/** Words with their links drawn. One on this site opens here, any other in a new tab. */
function Linked({ text, set = (words) => words }: { text: string; set?: (words: string) => string }) {
  return cutAtLinks(text).map((piece, i) => {
    if (typeof piece === "string") return <Fragment key={i}>{set(piece)}</Fragment>;
    const { words, href } = piece;
    if (href.startsWith("/")) {
      return (
        <Link key={i} className="link" href={href}>
          {set(words)}
        </Link>
      );
    }
    const away = href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <a key={i} className="link" href={href} {...away}>
        {set(words)}
      </a>
    );
  });
}

function Copy({ words }: { words: Words }) {
  return (
    <>
      <span data-l="en" lang="en">
        <Linked text={words.en} set={typeset} />
      </span>
      <span data-l="zh" lang="zh-Hant">
        <Linked text={words.zh} />
      </span>
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if ("visitChoice" in block) {
    return (
      <p className="m-0">
        <VisitChoice />
      </p>
    );
  }
  if ("list" in block) {
    return (
      <ul className="m-0 grid list-disc gap-1.5 pl-5">
        {block.list.map((words) => (
          <li key={words.en}>
            <Copy words={words} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p className="m-0">
      <Copy words={block} />
    </p>
  );
}

/** A page of plain words in parts: the privacy notice and the website terms (DAN-285). */
export function LegalPage({
  title,
  lead,
  parts,
  changed,
}: {
  title: Words;
  lead: Words;
  parts: readonly LegalPart[];
  changed: Words;
}) {
  return (
    <SiteShell>
      <section className={section}>
        <div className={wrap}>
          <SectionHead main title={<L {...title} />}>
            <p className="m-0">
              <L {...lead} />
            </p>
          </SectionHead>
          <div className="card mt-10 grid max-w-3xl gap-8 p-6 sm:p-8">
            {parts.map((part) => (
              // The header stays at the top of the page, so a link to a part must stop below it.
              <section key={part.id} id={part.id} aria-labelledby={`${part.id}-title`} className="scroll-mt-24">
                <h2 id={`${part.id}-title`} className="m-0 text-lg font-semibold tracking-[-0.01em]">
                  <L {...part.title} />
                </h2>
                <div className="mt-1.5 grid gap-3 leading-relaxed text-ink-soft">
                  {part.blocks.map((block, i) => (
                    <Block key={i} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </div>
          <p className="mb-0 mt-5 text-sm text-ink-soft">
            <L {...changed} />
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
