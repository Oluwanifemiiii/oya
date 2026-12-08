"use client";
import { useActionState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import { logOutOtherDevicesAction, type LogOutOthersState } from "./actions";

export function LogOutOthers({ others }: { others: number }) {
  const toast = useToast();
  const [state, action, pending] = useActionState<LogOutOthersState>(logOutOtherDevicesAction, {});
  useEffect(() => {
    if (state.done) toast({ message: "Logged out of your other devices" });
    if (state.error) toast({ message: state.error, tone: "error" });
  }, [state, toast]);

  return (
    <form action={action}>
      <Button type="submit" variant="destructive" full disabled={pending || others === 0}>
        <Icon name="logout" size={20} />
        {pending ? "Logging out…" : others === 0 ? "No other devices logged in" : "Log out of other devices"}
      </Button>
    </form>
  );
}
