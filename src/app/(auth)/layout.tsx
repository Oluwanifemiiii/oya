import { Screen } from "@/components/ui/Screen";

/** Account screens: no tab bar, phone-width column. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <Screen>{children}</Screen>;
}
