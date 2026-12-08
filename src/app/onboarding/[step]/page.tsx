import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { getSetting } from "@/lib/settings";

type Props = { params: Promise<{ step: string }> };

const ART = {
  search: "M11 3a8 8 0 1 0 0 16a8 8 0 1 0 0-16M21 21l-4.3-4.3",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4",
  lock: "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
};

function slides(inspectionHours: number) {
  return [
    {
      title: "How buying works", art: ART.search,
      points: [
        "Find something you like and message the seller with any questions.",
        "Pay on Oya by card, bank transfer or USSD.",
        "An Oya rider brings it. Give them your delivery code once the parcel is in your hands.",
      ],
    },
    {
      title: "Buyer Protection", art: ART.shield,
      points: [
        "Pay through Oya. Your money is held, not sent to the seller.",
        `After delivery you have ${inspectionHours} hours to check the item against the photos.`,
        "Everything fine? Confirm and the seller is paid. Problem? Report it and your money stays held while we sort it out.",
      ],
    },
    {
      title: "Staying safe", art: ART.lock,
      points: [
        "Never pay outside Oya. Bank transfers to a seller are not covered.",
        "Never share an OTP, PIN or password. Oya staff will never ask for one.",
        "If someone asks you to, tap Report in the chat.",
      ],
    },
  ];
}

export const metadata = { title: "Welcome to Oya" };

export default async function OnboardingStep({ params }: Props) {
  const n = Number((await params).step);
  if (![1, 2, 3].includes(n)) notFound();
  const all = slides(await getSetting<number>("inspection_window_hours"));
  const slide = all[n - 1];
  const last = n === all.length;

  return (
    <>
      <div className="flex min-h-[52px] items-center justify-between pl-5 pr-2 pt-2">
        <span className="text-[13px] text-text-2">{n} of {all.length}</span>
        <Link href="/onboarding/interests" className="flex h-11 items-center px-3 text-[15px] font-semibold text-text-2 no-underline">Skip</Link>
      </div>

      <main className="flex flex-1 flex-col px-4 pt-2">
        <div className="flex flex-1 flex-col gap-5 rounded-lg bg-cream p-6 text-ink">
          <svg viewBox="0 0 160 110" width="170" height="117" aria-hidden="true" className="block">
            <path d="M6 18 Q34 10 52 44" fill="none" className="stroke-ink" strokeWidth="3.5" strokeLinecap="round" />
            <g transform="rotate(-8 95 60)">
              <path d="M48 28 H140 Q150 28 150 38 V82 Q150 92 140 92 H48 L26 60 Z" className="fill-oya" />
              <circle cx="52" cy="60" r="7" className="fill-cream" />
              <g transform="translate(82 36) scale(2)" fill="none" className="stroke-ink" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d={slide.art} />
              </g>
            </g>
          </svg>
          <h1 className="font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.01em]">{slide.title}</h1>
          <ol className="flex flex-col gap-5">
            {slide.points.map((p, i) => (
              <li key={i} className="grid grid-cols-[28px_minmax(0,1fr)] items-start gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-ink text-[13px] font-semibold text-cream">{i + 1}</span>
                <span className="text-base leading-[23px]">{p}</span>
              </li>
            ))}
          </ol>
        </div>
      </main>

      <div className="flex items-center justify-between gap-4 px-4 pb-6 pt-5">
        <div className="flex gap-1.5" aria-hidden="true">
          {all.map((_, i) => <span key={i} className={cn("h-2 rounded-full", i === n - 1 ? "w-[22px] bg-oya" : "w-2 bg-surface-3")} />)}
        </div>
        <ButtonLink href={last ? "/onboarding/interests" : `/onboarding/${n + 1}`} className="min-w-[150px]">
          {last ? "Get started" : "Next"}
        </ButtonLink>
      </div>
    </>
  );
}
