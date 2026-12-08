"use client";
import { Icon } from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";

/** Native share sheet on phones; copies the link elsewhere. */
export function ShareButton({ title, label, className }: { title: string; label: string; className?: string }) {
  const toast = useToast();
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title, url }); } catch { /* closed the sheet */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      toast({ message: "Link copied" });
    } catch {
      toast({ message: "Couldn't copy the link. Copy it from the address bar.", tone: "error" });
    }
  }
  return (
    <button type="button" onClick={share} aria-label={label} className={cn("flex h-11 w-11 items-center justify-center", className)}>
      <Icon name="share" size={20} />
    </button>
  );
}
