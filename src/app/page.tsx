import { redirect } from "next/navigation";
import { AppHeader } from "@/components/ui/AppHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { TabBar } from "@/components/ui/TabBar";
import { getSession } from "@/lib/access";

// Placeholder until M2, when Home is built from Home.dc.html with real listings.
// Checks the real session (not just the cookie) so a stale cookie can't loop with /welcome.
export default async function Home() {
  if (!(await getSession())) redirect("/welcome");
  return (
    <Screen className="pb-[88px]">
      <AppHeader />
      <main className="flex flex-1 flex-col px-4 pt-2">
        <EmptyState
          title="Nothing listed yet"
          body="Fashion from sellers across Lagos will show here once listings open."
        />
      </main>
      <TabBar />
    </Screen>
  );
}
