import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/** Filter chip: 44 tall, radius 8. Selected shows a check and an orange outline. */
export function Chip({ selected, count, icon, className, children, ...rest }:
  { selected?: boolean; count?: number; icon?: "sliders"; children: React.ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" aria-pressed={selected} className={cn(
      "inline-flex h-11 items-center gap-1.5 rounded-md border px-3.5 text-sm font-medium text-text transition-colors",
      selected ? "border-oya bg-oya/14" : "border-line bg-surface-1",
      "disabled:border-dashed disabled:border-surface-3 disabled:bg-transparent disabled:text-text-disabled",
      className)} {...rest}>
      {selected && <Icon name="check" size={16} strokeWidth={2} className="text-oya-text" />}
      {icon && <Icon name={icon} size={16} />}
      {children}
      {count ? <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-xs bg-oya px-1 text-xs font-semibold text-ink">{count}</span> : null}
    </button>
  );
}
