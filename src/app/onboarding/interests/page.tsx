import { getMyOnboarding } from "@/lib/access";
import { InterestsForm } from "./InterestsForm";

export const metadata = { title: "Your interests" };

type Props = { searchParams: Promise<{ from?: string }> };

/** End of onboarding, and the "Your interests" screen from Profile (?from=profile). */
export default async function InterestsPage({ searchParams }: Props) {
  const fromProfile = (await searchParams).from === "profile";
  const { interests } = await getMyOnboarding();
  return <InterestsForm initial={interests} fromProfile={fromProfile} />;
}
