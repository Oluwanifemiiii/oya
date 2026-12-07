import { redirect } from "next/navigation";
import { ScreenHeader } from "@/components/ui/Screen";
import { getSession } from "@/lib/access";
import { SignUpForm } from "./SignUpForm";

export const metadata = { title: "Create your account" };

export default async function SignUpPage() {
  if (await getSession()) redirect("/");
  return (
    <>
      <ScreenHeader title="Create your account" backHref="/welcome" bordered />
      <SignUpForm />
    </>
  );
}
