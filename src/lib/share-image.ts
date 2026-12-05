/**
 * The picture shown when a dan.partners link is shared on WhatsApp, Facebook
 * and the like. It is served at /share-image.png (src/app/share-image.png),
 * a path with a file extension, so the site's trailing-slash redirect does
 * not apply to it. Every page that sets openGraph must list it, because a
 * page's own openGraph replaces the layout's.
 */
export const shareImage = {
  url: "/share-image.png",
  width: 1200,
  height: 630,
  alt: "Dan 單: online orders and payments for small UK businesses",
};
