import { redirect } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { getSession } from "@/lib/access";

export const metadata = { title: "Welcome" };

export default async function WelcomePage() {
  if (await getSession()) redirect("/");
  return (
    <>
      {/* Cream panel: the home of the logo */}
      <div className="mx-4 mt-4 flex h-[420px] flex-col items-center justify-center gap-7 rounded-sheet bg-cream text-ink">
        <Logo height={110} surface="cream" label="Oya.com" />
        <span className="font-display text-lg font-medium tracking-[0.16em]">BUY IT. SELL IT. OYA.</span>
      </div>
      <div className="flex flex-1 flex-col gap-6 px-5 pb-6 pt-7">
        <p className="text-lg leading-normal">
          Buy and sell pre-loved and new fashion in Lagos. Your money is held until your order arrives.
        </p>
        <div className="mt-auto flex flex-col gap-3">
          <ButtonLink href="/signup" full>Sign up</ButtonLink>
          <ButtonLink href="/login" variant="secondary" full>Log in</ButtonLink>
        </div>
      </div>
    </>
  );
}
