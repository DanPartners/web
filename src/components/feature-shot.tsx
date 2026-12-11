import { L } from "@/components/l";
import type { FeatureShot as Shot } from "@/lib/features";

/**
 * A real screenshot from Dan on a feature page: a phone, or a tablet or
 * computer screen. The image is a ready-made WebP in public/features/, shown
 * as it is (no image service). With a Chinese screenshot too, each language
 * shows its own; the hidden one is lazy, so it is not fetched.
 */
export function FeatureShot({ shot, priority = false }: { shot: Shot; priority?: boolean }) {
  const phone = shot.kind === "phone";
  const images = shot.srcZh
    ? [
        { lang: "en", src: shot.src, alt: shot.altEn },
        { lang: "zh", src: shot.srcZh, alt: shot.altZh },
      ]
    : [{ lang: undefined, src: shot.src, alt: shot.altEn }];

  return (
    <figure className={`m-0 ${phone ? "mx-auto w-full max-w-[20rem]" : "w-full"}`}>
      <div className={phone ? "feature-phone" : "feature-screen"}>
        {phone ? null : (
          <div aria-hidden className="feature-screen__bar">
            <span />
            <span />
            <span />
          </div>
        )}
        {images.map((image) => (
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
            className="block h-auto w-full"
          />
        ))}
      </div>
      <figcaption className="mt-3 text-center text-[0.875rem] leading-relaxed text-ink-soft">
        <L en={shot.altEn} zh={shot.altZh} />
      </figcaption>
    </figure>
  );
}
