import { AppFrame } from "@/components/web/AppFrame";

/** Seller set-up screens. Forms read best narrow, so laptops get the same column under the desktop header. */
export default function SellLayout({ children }: { children: React.ReactNode }) {
  return <AppFrame>{children}</AppFrame>;
}
