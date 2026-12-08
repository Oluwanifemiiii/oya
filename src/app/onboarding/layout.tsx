import { Screen } from "@/components/ui/Screen";

/** Buyer onboarding: full-screen phone column, no tab bar (like the account screens). */
export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <Screen>{children}</Screen>;
}
