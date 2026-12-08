import { PolicyPage, type PolicySection } from "@/components/policy/PolicyPage";
import { getSetting } from "@/lib/settings";

export const metadata = { title: "Privacy Policy", description: "What personal data Oya collects, why, and who sees it." };

export default async function PrivacyPage() {
  const version = await getSetting<string>("terms_version");

  // Plain-language summaries only. Each one describes what the app actually does today;
  // the legal text, reviewed against the Nigeria Data Protection Act 2023, comes from Oya's lawyers.
  const sections: PolicySection[] = [
    {
      title: "What we collect",
      summary: "Your name, email and phone number when you sign up, and your delivery address when you buy. Sellers also give business details, and ID and bank details before a payout.",
    },
    {
      title: "Why we use it",
      summary: "To run your account, let riders and sellers reach you about orders, pay sellers, and help us stop fraud.",
    },
    {
      title: "Who can see it",
      summary: "Other users never see your email, phone number or exact address. Your full address goes only to the seller and rider of an order you pay for.",
    },
    {
      title: "Partners who process it",
      summary: "Companies that send our emails and text codes, take payments and check IDs get only what they need for that job.",
    },
    {
      title: "How long we keep it",
      summary: "While your account is open, and longer where the law says we must keep records of payments.",
    },
    {
      title: "Your rights",
      summary: "You can ask to see, correct or delete your data, or withdraw your consent.",
    },
    {
      title: "Keeping it safe",
      summary: "Passwords are stored scrambled, never as typed. Card details go straight to the payment partner and never reach Oya.",
    },
    {
      title: "Cookies",
      summary: "We use a cookie to keep you logged in.",
    },
  ];

  return <PolicyPage title="Privacy Policy" href="/privacy" version={version} sections={sections} />;
}
