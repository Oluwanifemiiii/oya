import Link from "next/link";
import { redirect } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { Note } from "@/components/ui/Note";
import { ScreenHeader } from "@/components/ui/Screen";
import { TabBar } from "@/components/ui/TabBar";
import { getMySellerAccount, getMySetupProgress, getSession } from "@/lib/access";
import { formatNG } from "@/lib/phone";

export const metadata = { title: "Set up your shop" };

type Step = { title: string; detail: string; done: boolean; action?: { label: string; href: string } };

export default async function SellerChecklistPage() {
  const account = await getMySellerAccount();
  if (!account) redirect("/sell/start");
  const [p, session] = await Promise.all([getMySetupProgress(), getSession()]);

  // Steps without an action open in later milestones (photos M2, listings M2, ID M3, bank M4).
  const steps: Step[] = [
    { title: "Verify phone", detail: p.phone ? formatNG(p.phone) : "Riders and buyers reach you about orders", done: !!p.phone,
      action: p.phone ? undefined : { label: "Verify", href: "/verify-phone" } },
    { title: "Add a profile photo", detail: account.type === "business" ? "A clear logo gets more follows" : "A clear photo helps buyers trust you", done: p.hasPhoto },
    { title: "List your first item", detail: "Takes about 3 minutes", done: p.hasListing },
    { title: "Verify ID", detail: "Needed before you can withdraw money", done: p.idVerified },
    { title: "Add a bank account", detail: "Where your payouts go", done: p.hasBank },
  ];
  const done = steps.filter((s) => s.done).length;
  const name = account.type === "business" ? account.shopName : session?.user.name;

  return (
    <>
      <header className="flex min-h-[60px] items-center gap-1 border-b border-surface-3 pl-1 pr-1.5">
        <Link href="/" aria-label="Back" className="flex h-11 w-11 items-center justify-center text-text"><Icon name="back" /></Link>
        <div className="flex min-w-0 flex-1 flex-col">
          <h1 className="text-[17px] font-semibold leading-[22px]">Set up your shop</h1>
          <span className="truncate text-xs text-text-3">{name} · {account.type === "business" ? "Business" : "Personal"}</span>
        </div>
        <span className="w-11" />
      </header>

      <main className="flex flex-col gap-5 px-4 pb-[96px] pt-5 lg:pb-8">
        <div className="flex flex-col gap-2.5">
          <span className="font-display text-[26px] font-semibold">{done} of {steps.length} done</span>
          <div role="progressbar" aria-label="Set-up progress" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={done}
            className="grid gap-1" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
            {steps.map((s, i) => <span key={i} className={i < done ? "h-1.5 rounded-[3px] bg-oya" : "h-1.5 rounded-[3px] bg-surface-3"} />)}
          </div>
        </div>

        <ul className="flex flex-col">
          {steps.map((s) => (
            <li key={s.title} className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-3 border-b border-surface-3 py-3.5">
              {s.done ? (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-success text-ink">
                  <Icon name="check" size={16} strokeWidth={3} />
                </span>
              ) : <span className="h-7 w-7 rounded-full border-2 border-line-strong" />}
              <span className="flex flex-col gap-0.5">
                <span className={s.done ? "text-[15px] font-medium text-text-2 line-through" : "text-[15px] font-medium"}>{s.title}</span>
                <span className="text-[13px] leading-[18px] text-text-3">{s.detail}</span>
              </span>
              {s.done ? <span className="text-[13px] text-success">Done</span>
                : s.action ? (
                  <Link href={s.action.href}
                    className="flex min-h-11 items-center rounded-sm border border-line-strong px-3 text-sm font-semibold text-text no-underline">
                    {s.action.label}
                  </Link>
                ) : <span className="text-[13px] text-text-3">Opens soon</span>}
            </li>
          ))}
        </ul>

        <Note icon="info">You can list and sell before finishing. Sales wait safely in your wallet until ID and bank details are added.</Note>

        <div className="flex flex-col gap-1">
          {account.type === "business" ? (
            <Link href="/sell/business" className="flex min-h-11 items-center gap-2 text-sm font-semibold text-oya-text no-underline">
              <Icon name="building" size={20} />Edit business details
            </Link>
          ) : (
            <Link href="/sell/business" className="flex min-h-11 items-center gap-2 text-sm font-semibold text-oya-text no-underline">
              <Icon name="store" size={20} />Switch to a Business account
            </Link>
          )}
        </div>
      </main>
      <div className="lg:hidden"><TabBar /></div>
    </>
  );
}
