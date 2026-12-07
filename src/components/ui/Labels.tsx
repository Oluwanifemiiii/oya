import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

export type Condition = "new_with_tags" | "new_without_tags" | "like_new" | "good" | "fair";

/** Steps down in fill from light to outline, so the scale reads without colour. Seller chooses; Oya does not inspect. */
const CONDITION: Record<Condition, { label: string; style: string }> = {
  new_with_tags: { label: "New with tags", style: "bg-cream text-ink" },
  new_without_tags: { label: "New without tags", style: "bg-surface-3 text-text shadow-[inset_0_0_0_1px_var(--color-cream)]" },
  like_new: { label: "Like new", style: "bg-surface-3 text-text" },
  good: { label: "Good", style: "bg-surface-2 text-text-2" },
  fair: { label: "Fair", style: "bg-transparent text-text-2 shadow-[inset_0_0_0_1px_var(--color-line-strong)]" },
};

export const conditionLabel = (c: Condition) => CONDITION[c].label;

export function ConditionLabel({ condition, className }: { condition: Condition; className?: string }) {
  const c = CONDITION[condition];
  return <span className={cn("inline-block rounded-xs px-2 py-1 text-[13px] font-medium leading-none", c.style, className)}>{c.label}</span>;
}

export type BadgeKind = "email" | "phone" | "id" | "registered_business";

/** Each badge names exactly what Oya checked. Never "Trusted seller", "Verified items" or "Inspected". */
const BADGE: Record<BadgeKind, { label: string; icon: IconName }> = {
  email: { label: "Email verified", icon: "mail" },
  phone: { label: "Phone verified", icon: "phone" },
  id: { label: "ID verified", icon: "idCard" },
  registered_business: { label: "Registered business", icon: "building" },
};

export function VerificationBadge({ kind }: { kind: BadgeKind }) {
  const b = BADGE[kind];
  return (
    <span className="inline-flex items-center gap-2 self-start rounded-sm bg-surface-2 py-[5px] pl-2 pr-2.5 text-[13px] font-medium text-text">
      <Icon name={b.icon} size={16} className="text-success" />
      {b.label}
    </span>
  );
}

export function SellerTypeTag({ type }: { type: "personal" | "business" }) {
  return (
    <span className="inline-block rounded-xs border border-line px-2 py-0.5 text-xs text-text-2">
      {type === "business" ? "Business" : "Personal"}
    </span>
  );
}
