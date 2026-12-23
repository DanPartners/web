import {
  Armchair,
  BarChart3,
  BellRing,
  Bike,
  CalendarDays,
  Clock,
  CreditCard,
  FileUp,
  Globe,
  Languages,
  LayoutDashboard,
  Monitor,
  Package,
  Palette,
  Printer,
  QrCode,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  TicketPercent,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import type { FeatureSlug } from "@/lib/features";

/** One Lucide icon for each feature. */
const icons: Record<FeatureSlug, LucideIcon> = {
  "ordering-page": Store,
  "order-ahead": ShoppingBag,
  "table-ordering": QrCode,
  delivery: Bike,
  "ways-to-pay": CreditCard,
  "menu-and-allergens": UtensilsCrossed,
  "order-tracking": Smartphone,
  "orders-board": LayoutDashboard,
  "kitchen-printing": Printer,
  "floor-plan": Armchair,
  sales: BarChart3,
  "menu-import": FileUp,
  "own-web-address": Globe,
  "stock-counts": Package,
  "promo-codes": TicketPercent,
  "table-bookings": CalendarDays,
  "table-calls": BellRing,
  "kitchen-screens": Monitor,
  "menus-by-time-of-day": Clock,
  "menu-languages": Languages,
  "ai-assistant": Sparkles,
  "own-ordering-site": Palette,
};

export function FeatureTile({ slug, small = false }: { slug: FeatureSlug; small?: boolean }) {
  const Glyph = icons[slug];
  return (
    <span aria-hidden className={small ? "tile tile--sm" : "tile"}>
      <Glyph strokeWidth={1.75} />
    </span>
  );
}
