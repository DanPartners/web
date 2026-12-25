import { typeset } from "@/lib/typeset";

/**
 * One piece of copy in both languages. The page holds both; CSS shows the one
 * that matches <html lang>. The English is set as type on its way (typeset.ts).
 *
 * DRAFT: the Traditional Chinese (zh) copy in this site was written without a
 * native check. It is to be checked by a Cantonese speaker before launch.
 */
export function L({ en, zh }: { en: string; zh: string }) {
  return (
    <>
      <span data-l="en" lang="en">
        {typeset(en)}
      </span>
      <span data-l="zh" lang="zh-Hant">
        {zh}
      </span>
    </>
  );
}

/**
 * The same words in the language that is not being read, set small beside the
 * first, as an order slip has both (DAN-287). It repeats, so it is not read out.
 */
export function Other({ en, zh }: { en: string; zh: string }) {
  return (
    <span aria-hidden>
      <span data-o="en" lang="en">
        {typeset(en)}
      </span>
      <span data-o="zh" lang="zh-Hant">
        {zh}
      </span>
    </span>
  );
}
