import type { CSSProperties } from "react";
import { L } from "@/components/l";
import type { FeatureShot as Shot } from "@/lib/features";

/**
 * A real screenshot in its frame: a phone, or a tablet or computer screen. The
 * image is a ready-made WebP in public/features/, shown as it is (no image
 * service). With a Chinese screenshot too, each language shows its own; the
 * hidden one is lazy, so it is not fetched.
 *
 * On a phone, a whole screen is too small to read, so it shows `shot.focus`:
 * the part the feature is about (DAN-223).
 */
export function ShotPicture({ shot, priority = false }: { shot: Shot; priority?: boolean }) {
  const phone = shot.kind === "phone";
  const images = shot.srcZh
    ? [
        { lang: "en", src: shot.src, alt: shot.altEn },
        { lang: "zh", src: shot.srcZh, alt: shot.altZh },
      ]
    : [{ lang: undefined, src: shot.src, alt: shot.altEn }];
  const pictures = images.map((image) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={image.src}
      data-l={image.lang}
      src={image.src}
      alt={image.alt}
      width={shot.width}
      height={shot.height}
      loading={priority && image.lang !== "zh" ? "eager" : "lazy"}
      decoding="async"
      className="block"
    />
  ));
  if (phone) return <div className="feature-phone">{pictures}</div>;
  const focus = shot.focus;
  return (
    <div className="feature-screen">
      <div aria-hidden className="feature-screen__bar">
        <span />
        <span />
        <span />
      </div>
      {focus ? (
        <div
          className="feature-screen__view"
          style={
            {
              "--view": `${focus.width} / ${focus.height}`,
              "--view-width": `${(shot.width / focus.width) * 100}%`,
              "--view-left": `${(-focus.x / focus.width) * 100}%`,
              "--view-top": `${(-focus.y / focus.height) * 100}%`,
            } as CSSProperties
          }
        >
          {pictures}
        </div>
      ) : (
        pictures
      )}
    </div>
  );
}

/** The screenshot on a feature's own page, with what it shows in words. */
export function FeatureShot({ shot, priority = false }: { shot: Shot; priority?: boolean }) {
  return (
    <figure className={`m-0 ${shot.kind === "phone" ? "mx-auto w-full max-w-[20rem]" : "w-full"}`}>
      <ShotPicture shot={shot} priority={priority} />
      <figcaption className="mt-3 text-center text-[0.875rem] leading-relaxed text-ink-soft">
        <L en={shot.altEn} zh={shot.altZh} />
      </figcaption>
    </figure>
  );
}
