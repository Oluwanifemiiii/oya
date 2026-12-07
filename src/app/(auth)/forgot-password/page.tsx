import { ScreenHeader } from "@/components/ui/Screen";
import { ForgotForm } from "./ForgotForm";

export const metadata = { title: "Reset password" };

export default function ForgotPasswordPage() {
  return (
    <>
      <ScreenHeader title="Reset password" backHref="/login" />
      <ForgotForm />
    </>
  );
}
