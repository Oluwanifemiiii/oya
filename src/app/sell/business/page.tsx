import { ScreenHeader } from "@/components/ui/Screen";
import { getMyBusinessDetails, getMySellerAccount } from "@/lib/access";
import { BusinessForm } from "./BusinessForm";

export const metadata = { title: "Business details" };

/** New Business sellers, Personal sellers upgrading, and Business sellers editing their details. */
export default async function BusinessDetailsPage() {
  const [account, details] = await Promise.all([getMySellerAccount(), getMyBusinessDetails()]);
  const initial = details
    ? {
        businessName: details.businessName,
        ownerName: details.ownerName,
        businessPhone: details.businessPhone?.replace(/^\+234/, "0") ?? "",
        state: details.state ?? "Lagos",
        area: details.area ?? "",
        address: details.address,
        cacNumber: details.cacNumber ?? "",
        instagram: details.socials.instagram ?? "",
        tiktok: details.socials.tiktok ?? "",
        website: details.socials.website?.replace(/^https:\/\//, "") ?? "",
      }
    : undefined;
  return (
    <>
      <ScreenHeader title="Business details" backHref={account ? "/sell/setup" : "/sell/start"} bordered />
      <BusinessForm initial={initial} />
    </>
  );
}
