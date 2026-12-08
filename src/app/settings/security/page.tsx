import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { AppFrame } from "@/components/web/AppFrame";
import { getMySecurity } from "@/lib/access";
import { describeDevice } from "@/lib/devices";
import { LogOutOthers } from "./LogOutOthers";
import { TwoStepSwitch } from "./TwoStepSwitch";

export const metadata = { title: "Security" };

const dayMonthYear = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Lagos" });

function activeAgo(d: Date) {
  const mins = Math.floor((Date.now() - d.getTime()) / 60_000);
  if (mins < 60) return "active in the last hour";
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `active ${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  const days = Math.floor(hours / 24);
  if (days < 14) return `active ${days} ${days === 1 ? "day" : "days"} ago`;
  const weeks = Math.floor(days / 7);
  return `active ${weeks} weeks ago`;
}

/** Security.dc.html: password, two-step verification, logged-in devices. */
export default async function SecurityPage() {
  const sec = await getMySecurity();
  const others = sec.devices.filter((d) => !d.current).length;

  return (
    <AppFrame>
      <header className="flex min-h-[60px] items-center gap-1 border-b border-surface-3 pl-1 pr-1.5">
        <Link href="/profile" aria-label="Back" className="flex h-11 w-11 items-center justify-center text-text"><Icon name="back" /></Link>
        <h1 className="flex-1 text-[17px] font-semibold leading-[22px]">Security</h1>
        <span className="w-11" />
      </header>

      <main className="flex flex-col gap-5 px-4 pb-6 pt-4">
        {sec.hasPassword && (
          <Link href="/settings/security/password"
            className="flex min-h-14 items-center gap-3 border-b border-surface-3 py-1.5 text-text no-underline">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-surface-2 text-text-2"><Icon name="key" size={20} /></span>
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-[15px]">Change password</span>
              {sec.passwordChangedAt && <span className="text-xs text-text-3">Last changed {dayMonthYear(sec.passwordChangedAt)}</span>}
            </span>
            <Icon name="chevR" size={20} className="text-text-3" />
          </Link>
        )}

        <section aria-labelledby="two-step" className="flex flex-col gap-1">
          <h2 id="two-step" className="text-base font-semibold leading-[1.3]">Two-step verification</h2>
          <TwoStepSwitch enabled={sec.twoFactorEnabled} phone={sec.phone} locked={sec.isStaff} />
          <span className="text-xs leading-4 text-text-3">
            {sec.isStaff
              ? "Required for every Oya staff account. It can't be switched off."
              : "Recommended for sellers. It stops someone with your password from withdrawing your money."}
          </span>
        </section>

        <section aria-labelledby="devices" className="flex flex-col gap-1">
          <h2 id="devices" className="text-base font-semibold leading-[1.3]">Logged-in devices</h2>
          <ul className="flex flex-col">
            {sec.devices.map((d) => {
              const device = describeDevice(d.userAgent);
              return (
                <li key={d.id} className="flex min-h-[60px] items-center gap-3 border-b border-surface-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-surface-2 text-text-2">
                    <Icon name={device.kind === "phone" ? "phone" : "laptop"} size={20} />
                  </span>
                  <span className="flex flex-1 flex-col gap-0.5">
                    <span className="text-[15px]">{device.name}</span>
                    {d.current
                      ? <span className="text-xs text-success">This device</span>
                      : <span className="text-xs text-text-3">{activeAgo(d.lastActive)}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <LogOutOthers others={others} />
        <span className="text-xs leading-4 text-text-3">Don&apos;t recognise a device? Log it out, then change your password.</span>
      </main>
    </AppFrame>
  );
}
