import { redirect } from "next/navigation";
import { getMySellerAccount } from "@/lib/access";

/** Sell tab. Not a seller yet: choose a type. Seller: the set-up checklist until listing opens in M2. */
export default async function SellPage() {
  const account = await getMySellerAccount();
  redirect(account ? "/sell/setup" : "/sell/start");
}
