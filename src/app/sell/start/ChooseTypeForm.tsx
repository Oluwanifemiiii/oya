"use client";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Note } from "@/components/ui/Note";
import { ActionBar } from "@/components/ui/Screen";
import { cn } from "@/lib/cn";
import { chooseSellerTypeAction, type ChooseTypeState } from "../actions";

type Option = { value: "personal" | "business"; title: string; body: string; icon: IconName; points: string[] };

const OPTIONS: Option[] = [
  {
    value: "personal", title: "Personal seller", icon: "user",
    body: "For clothes, shoes and bags from your own wardrobe.",
    points: ["Your first name and photo on listings", "Payouts to a bank account in your own name"],
  },
  {
    value: "business", title: "Business or Creator", icon: "store",
    body: "For stock you buy or make to sell: thrift bales, your own label, a boutique.",
    points: ["Storefront with your business name, logo and banner", "Followers see your new drops", "Add a CAC number to show the Registered business badge"],
  },
];

export function ChooseTypeForm() {
  const [state, action, pending] = useActionState<ChooseTypeState, FormData>(chooseSellerTypeAction, {});
  const [type, setType] = useState<Option["value"] | null>(null);
  return (
    <form action={action} className="flex flex-1 flex-col">
      <fieldset aria-labelledby="sell-type" className="flex flex-col gap-5 px-4 pb-6 pt-5">
        <h2 id="sell-type" className="text-h3">How will you sell?</h2>
        {state.error && <Note tone="error">{state.error}</Note>}
        {OPTIONS.map((o) => {
          const on = type === o.value;
          return (
            <label key={o.value}
              className={cn("flex cursor-pointer items-start gap-3 rounded-[10px] bg-surface-1 p-3.5",
                on ? "border-2 border-oya p-[13px]" : "border border-line")}>
              <input type="radio" name="type" value={o.value} checked={on} onChange={() => setType(o.value)}
                className="mt-0.5 h-5 w-5 shrink-0 accent-oya" />
              <span className="flex flex-1 flex-col gap-1.5">
                <span className="flex items-center gap-2.5">
                  <span className={cn("flex h-10 w-10 items-center justify-center rounded-md bg-surface-2", on ? "text-oya-text" : "text-text-2")}>
                    <Icon name={o.icon} size={20} />
                  </span>
                  <span className="text-base font-semibold">{o.title}</span>
                </span>
                <span className="text-small text-text-2">{o.body}</span>
                <span className="flex flex-col gap-2">
                  {o.points.map((p) => (
                    <span key={p} className="flex items-start gap-2 text-small text-text-2">
                      <Icon name="check" size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-success" />{p}
                    </span>
                  ))}
                </span>
              </span>
            </label>
          );
        })}
        <Note icon="info">
          Items bought for resale must be listed from a Business account. Personal accounts that list resale stock may be paused.
        </Note>
      </fieldset>
      <ActionBar>
        <Button type="submit" full disabled={!type || pending}>
          {pending ? "Saving…" : type === "personal" ? "Continue as Personal" : type === "business" ? "Continue as Business" : "Choose how you'll sell"}
        </Button>
      </ActionBar>
    </form>
  );
}
