import type { CSSProperties, ReactNode } from "react";
import "./shop-item.css";
import { itemPicture, items, type ItemName } from "@/lib/items";

/**
 * One of the drawn shop items, standing on whatever is under it. `sizes` is how
 * wide it is shown, so that a phone gets the small picture. It is decoration:
 * the words beside it say what it is. `children` lie on top of the picture.
 */
export function ShopItem({ name, sizes, lazy = false, className = "", style, children }: { name: ItemName; sizes: string; lazy?: boolean; className?: string; style?: CSSProperties; children?: ReactNode }) {
  const { width, height } = items[name];
  return (
    <div className={`shop-item ${className}`} data-item={name} style={{ aspectRatio: `${width} / ${height}`, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={itemPicture(name)}
        srcSet={`${itemPicture(name, true)} ${Math.round(width / 2)}w, ${itemPicture(name)} ${width}w`}
        sizes={sizes}
        alt=""
        width={width}
        height={height}
        loading={lazy ? "lazy" : undefined}
      />
      {children}
    </div>
  );
}
