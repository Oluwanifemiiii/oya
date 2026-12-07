import { cn } from "@/lib/cn";

/** Static block with a slow 1.2s pulse at most. Feeds use these, not the loader. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("rounded-md bg-surface-2 motion-safe:animate-[pulse_1.2s_ease-in-out_infinite]", className)} />;
}

export function ListingCardSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-hidden="true">
      <Skeleton className="aspect-[4/5] w-full rounded-lg" />
      <Skeleton className="h-5 w-16" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}
