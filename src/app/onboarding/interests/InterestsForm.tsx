"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import type { Interests } from "@/db/schema";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { Note } from "@/components/ui/Note";
import { ActionBar } from "@/components/ui/Screen";
import { CLOTHING_SIZES_UK, INTEREST_CATEGORIES, SHOE_SIZES_UK } from "@/lib/validation/interests";
import { saveInterestsAction, skipInterestsAction, type InterestsState } from "../actions";

type Key = keyof Required<Interests>;
const GROUPS: { key: Key; legend: string; options: readonly string[] }[] = [
  { key: "categories", legend: "Categories", options: INTEREST_CATEGORIES },
  { key: "clothingSizes", legend: "Clothing size (UK)", options: CLOTHING_SIZES_UK },
  { key: "shoeSizes", legend: "Shoe size (UK)", options: SHOE_SIZES_UK },
];

export function InterestsForm({ initial, fromProfile }: { initial: Interests; fromProfile: boolean }) {
  const [state, action, pending] = useActionState<InterestsState, FormData>(saveInterestsAction, {});
  const [picked, setPicked] = useState<Record<Key, string[]>>({
    categories: initial.categories ?? [],
    clothingSizes: initial.clothingSizes ?? [],
    shoeSizes: initial.shoeSizes ?? [],
  });
  const toggle = (key: Key, value: string) =>
    setPicked((p) => ({ ...p, [key]: p[key].includes(value) ? p[key].filter((v) => v !== value) : [...p[key], value] }));
  const from = fromProfile ? "profile" : "onboarding";

  return (
    <>
      <div className="flex min-h-[52px] items-center justify-between pl-5 pr-2 pt-2">
        {fromProfile ? (
          <Link href="/profile" aria-label="Back" className="-ml-4 flex h-11 w-11 items-center justify-center text-text"><Icon name="back" /></Link>
        ) : (
          <span className="text-[13px] text-text-2">Personalise your feed</span>
        )}
        {!fromProfile && (
          <form action={skipInterestsAction}>
            <input type="hidden" name="from" value={from} />
            <button type="submit" className="flex h-11 items-center px-3 text-[15px] font-semibold text-text-2">Skip</button>
          </form>
        )}
      </div>

      <form action={action} className="flex flex-1 flex-col">
        <input type="hidden" name="from" value={from} />
        <div className="flex flex-col gap-7 px-5 pb-6 pt-2">
          <div className="flex flex-col gap-3">
            <h1 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.01em]">What are you shopping for?</h1>
            <p className="text-[15px] leading-normal text-text-2">We&apos;ll show these first. You can change them any time in Profile.</p>
          </div>
          {state.error && <Note tone="error">{state.error}</Note>}
          {GROUPS.map((g) => (
            <fieldset key={g.key} className="flex flex-col gap-3">
              <legend className="pb-3 text-base font-semibold">{g.legend}</legend>
              <div className="flex flex-wrap gap-2">
                {g.options.map((o) => {
                  const on = picked[g.key].includes(o);
                  return (
                    <Chip key={o} selected={on} onClick={() => toggle(g.key, o)}>
                      {o}
                    </Chip>
                  );
                })}
              </div>
              {picked[g.key].map((v) => <input key={v} type="hidden" name={g.key} value={v} />)}
            </fieldset>
          ))}
        </div>
        <ActionBar>
          <Button type="submit" full disabled={pending}>
            {pending ? "Saving…" : fromProfile ? "Save" : "Show my feed"}
          </Button>
        </ActionBar>
      </form>
    </>
  );
}
