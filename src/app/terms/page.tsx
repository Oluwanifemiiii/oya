import { PolicyPage, type PolicySection } from "@/components/policy/PolicyPage";
import { getSetting } from "@/lib/settings";

export const metadata = { title: "Terms of Use", description: "The rules for buying, selling and browsing on Oya." };

export default async function TermsPage() {
  const [version, inspectionHours] = await Promise.all([
    getSetting<string>("terms_version"),
    getSetting<number>("inspection_window_hours"),
  ]);

  // Summaries from WebPolicy.dc.html. Legal text comes from Oya's lawyers (brief, section 13).
  const sections: PolicySection[] = [
    { title: "Who these terms apply to", summary: "Everyone who uses Oya to buy, sell or browse." },
    { title: "Your account", summary: "Keep your details accurate and your login private." },
    { title: "Buying", summary: `Payments, the ${inspectionHours}-hour check and Buyer Protection.` },
    { title: "Selling", summary: "What you can list, and accurate descriptions and faults." },
    { title: "Fees", summary: "How fees are shown and charged." },
    { title: "Disputes", summary: "How Oya reviews and decides problems." },
    { title: "Ending your account", summary: "How you or Oya can close an account." },
  ];

  return <PolicyPage title="Terms of Use" href="/terms" version={version} sections={sections} />;
}
