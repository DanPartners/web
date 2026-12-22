import {
  Armchair,
  BarChart3,
  BellRing,
  Bike,
  CalendarClock,
  CalendarDays,
  Clock,
  CreditCard,
  FileSpreadsheet,
  FileUp,
  Globe,
  HeartHandshake,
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

/** One Lucide icon for each feature page, and for each feature coming with Dan Pro. */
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

const comingIcons: Record<string, LucideIcon> = {
  loyalty: HeartHandshake,
  "sales-reports": FileSpreadsheet,
  "scheduled-orders": CalendarClock,
};

export function FeatureTile({ slug, coming, small = false }: { slug?: FeatureSlug; coming?: string; small?: boolean }) {
  const Glyph = (slug ? icons[slug] : coming ? comingIcons[coming] : undefined) ?? Sparkles;
  return (
    <span aria-hidden className={small ? "tile tile--sm" : "tile"}>
      <Glyph strokeWidth={1.75} />
    </span>
  );
}
