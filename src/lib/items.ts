/**
 * The things of the trade: drawn, three-dimensional pictures of what stands on
 * a shop's counter (DAN-287). One set, one light and one angle. Each is in
 * public/items in two sizes: `<name>.webp`, 640px tall, and `<name>-s.webp`,
 * half of that. The numbers are the large picture's own size.
 */
export const items = {
  bag: { width: 498, height: 640 },
  bell: { width: 613, height: 640 },
  "card-stand": { width: 530, height: 640 },
  cloche: { width: 696, height: 640 },
  "coffee-machine": { width: 529, height: 640 },
  mixer: { width: 519, height: 640 },
  moped: { width: 626, height: 640 },
  "order-pad": { width: 606, height: 640 },
  printer: { width: 573, height: 640 },
  "shop-basket": { width: 615, height: 640 },
  stall: { width: 559, height: 640 },
} as const;

export type ItemName = keyof typeof items;

export const itemPicture = (name: ItemName, small = false) => `/items/${name}${small ? "-s" : ""}.webp`;
