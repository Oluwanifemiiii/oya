"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Item = { id: string; title: string };

/** Watches which section is on screen. Both tables of contents share it. */
function useActiveSection(items: Item[]) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Short last sections can't scroll to the top: at the bottom of the page, the jumped-to one (or the last) wins.
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        const hashed = els.find((el) => `#${el.id}` === location.hash);
        const line = Math.min(120, window.innerHeight * 0.3);
        const hashedTop = hashed?.getBoundingClientRect().top;
        const hashedOnScreen = hashed && hashedTop !== undefined && hashedTop >= -8 && hashedTop <= (atBottom ? window.innerHeight : line);
        // A short section you just jumped to stays marked while its heading is near the top (or anywhere on screen at the bottom).
        if (hashedOnScreen) return setActive(hashed.id);
        if (atBottom) return setActive(els[els.length - 1]?.id);
        const current = els.filter((el) => el.getBoundingClientRect().top <= line).pop() ?? els[0];
        setActive(current?.id);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("hashchange", update); };
  }, [items]);
  return active;
}

/** Phone: a select that jumps to the section. */
export function PolicyTocSelect({ items }: { items: Item[] }) {
  const active = useActiveSection(items);
  return (
    <div className="flex flex-col gap-1.5 lg:hidden">
      <label htmlFor="toc-m" className="text-sm font-medium">On this page</label>
      <select id="toc-m" value={active}
        onChange={(e) => { location.hash = e.target.value; }}
        className="h-12 rounded-md border border-line bg-surface-2 px-3 text-base text-text">
        {items.map((i) => <option key={i.id} value={i.id}>{i.title}</option>)}
      </select>
    </div>
  );
}

/** Laptop: a sticky list with the current section marked in orange. */
export function PolicyTocAside({ items }: { items: Item[] }) {
  const active = useActiveSection(items);
  return (
    <nav aria-label="On this page" className="sticky top-6 hidden w-[260px] shrink-0 flex-col gap-0.5 lg:flex">
      <span className="pb-2.5 pl-3.5 text-[13px] font-semibold text-text-3">On this page</span>
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined}
          className={cn("flex min-h-10 items-center border-l-2 px-3 text-sm no-underline",
            active === i.id ? "border-oya text-text" : "border-surface-3 text-text-2 hover:text-text")}>
          {i.title}
        </a>
      ))}
    </nav>
  );
}
