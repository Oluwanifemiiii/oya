import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

/** Inline note box. "success" is the green confirmation (e.g. email sent again). */
export function Note({ tone = "neutral", icon, children, className }: {
  tone?: "neutral" | "success" | "error"; icon?: IconName; children: React.ReactNode; className?: string;
}) {
  const styles = {
    neutral: "bg-surface-1 border-line",
    success: "bg-success/12 border-success/45",
    error: "bg-error/12 border-error/45",
  }[tone];
  const iconName = icon ?? (tone === "success" ? "check" : tone === "error" ? "alert" : "shield");
  const iconColor = { neutral: "text-text-2", success: "text-success", error: "text-error" }[tone];
  return (
    <div role="note" className={cn("flex items-start gap-2.5 rounded-[10px] border p-3.5", styles, className)}>
      <Icon name={iconName} size={20} className={cn("shrink-0", iconColor)} />
      <div className="text-sm leading-5 text-text">{children}</div>
    </div>
  );
}
