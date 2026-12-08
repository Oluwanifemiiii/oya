import { redirect } from "next/navigation";
import { ScreenHeader } from "@/components/ui/Screen";
import { getMySellerAccount } from "@/lib/access";
import { getSetting } from "@/lib/settings";
import { ChooseTypeForm } from "./ChooseTypeForm";

export const metadata = { title: "Become a seller" };

export default async function BecomeSellerPage() {
  if (await getMySellerAccount()) redirect("/sell/setup");
  const hours = await getSetting<number>("inspection_window_hours");
  return (
    <>
      <ScreenHeader title="Become a seller" backHref="/" bordered />
      <div className="px-4 pt-4">
        <div className="flex flex-col gap-3 rounded-lg bg-cream p-5 text-ink">
          <svg viewBox="0 0 160 110" width="130" height="89" aria-hidden="true" className="block">
            <path d="M6 18 Q34 10 52 44" fill="none" className="stroke-ink" strokeWidth="3.5" strokeLinecap="round" />
            <g transform="rotate(-8 95 60)">
              <path d="M48 28 H140 Q150 28 150 38 V82 Q150 92 140 92 H48 L26 60 Z" className="fill-oya" />
              <circle cx="52" cy="60" r="7" className="fill-cream" />
              <g transform="translate(82 36) scale(2)" fill="none" className="stroke-ink" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9a3 3 0 0 0 6 0a3 3 0 0 0 6 0a3 3 0 0 0 6 0M9 20v-5h6v5" />
              </g>
            </g>
          </svg>
          <h1 className="font-display text-[28px] font-semibold leading-[1.1]">Start selling on Oya</h1>
          <p className="text-[15px] leading-[22px] text-on-cream-2">
            Buyers pay Oya first, so you never chase a transfer. You&apos;re paid when the buyer confirms the order, or {hours} hours after delivery.
          </p>
        </div>
      </div>
      <ChooseTypeForm />
    </>
  );
}
