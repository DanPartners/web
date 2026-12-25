import { CopyEmail } from "@/components/copy-email";
import { site } from "@/site";

/*
 * Where to send a menu, wherever the site asks for one (DAN-211, text 77). The address opens the
 * mail app, stands in the words to be read, and has a button that copies it where there is none.
 */
export function SendMenu({ className = "" }: { className?: string }) {
  // Padding on an inline link makes it 44px to a finger and leaves the lines where they are.
  const address = (
    <a className="link py-3" href={`mailto:${site.contactEmail}`}>
      {site.contactEmail}
    </a>
  );
  return (
    <p className={className}>
      <span data-l="en" lang="en">
        Email a photo or PDF of your menu to {address}.
      </span>
      <span data-l="zh" lang="zh-Hant">
        請把餐牌的相片或 PDF 電郵至 {address}。
      </span>
      <CopyEmail />
    </p>
  );
}
