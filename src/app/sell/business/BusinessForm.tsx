"use client";
import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { PhoneField, SelectField, TextField } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { Note } from "@/components/ui/Note";
import { ActionBar } from "@/components/ui/Screen";
import { LAGOS_AREAS, STATES } from "@/lib/places";
import { saveBusinessDetailsAction, type BusinessDetailsState, type BusinessDetailsValues } from "../actions";

const prefix = (text: string) => <span className="mr-2.5 border-r border-line pr-2.5 text-base text-text-2">{text}</span>;

export function BusinessForm({ initial }: { initial?: BusinessDetailsValues }) {
  const [state, action, pending] = useActionState<BusinessDetailsState, FormData>(saveBusinessDetailsAction, {});
  const e = state.errors ?? {};
  const v = state.values ?? initial ?? {};
  // key: remount inputs with the submitted values after a failed save, so defaultValue shows what was typed
  return (
    <form action={action} noValidate className="flex flex-1 flex-col" key={JSON.stringify(state.values ?? null)}>
      <div className="flex flex-col gap-[18px] px-4 pb-6 pt-5">
        {e.form && <Note tone="error">{e.form}</Note>}
        <TextField label="Business name" name="businessName" autoComplete="organization" defaultValue={v.businessName}
          hint="Shown on your storefront and listings" error={e.businessName} required />
        <TextField label="Owner's full name" name="ownerName" autoComplete="name" defaultValue={v.ownerName}
          hint="Must match your ID. Buyers don't see it." error={e.ownerName} required />
        <PhoneField label="Business phone" name="businessPhone" placeholder="803 412 7781" defaultValue={v.businessPhone}
          hint="For riders and Oya Support. Buyers don't see it." error={e.businessPhone} required />
        <div className="grid grid-cols-2 gap-3">
          <SelectField label="State" name="state" defaultValue={v.state ?? "Lagos"} error={e.state}>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </SelectField>
          <SelectField label="Area" name="area" defaultValue={v.area ?? ""} error={e.area}>
            <option value="" disabled>Choose</option>
            {LAGOS_AREAS.map((a) => <option key={a}>{a}</option>)}
          </SelectField>
        </div>
        <TextField label="Business address" name="address" autoComplete="street-address" defaultValue={v.address}
          hint="Used for pickups. Buyers see your area only." error={e.address} required />

        <div className="flex flex-col gap-2">
          <TextField label="CAC registration number (optional)" name="cacNumber" placeholder="RC 1849302"
            defaultValue={v.cacNumber} error={e.cacNumber} />
          <p className="flex items-start gap-2 text-[13px] leading-[18px] text-text-2">
            <Icon name="building" size={16} className="mt-px shrink-0 text-success" />
            <span>
              Adding it unlocks the <strong className="font-semibold text-text">Registered business</strong> badge once
              we&apos;ve matched the number and name with the CAC. Without it you can still sell as a Business.
            </span>
          </p>
        </div>

        <h2 className="mt-2 text-base font-semibold">Social links</h2>
        <TextField label="Instagram" name="instagram" placeholder="username" autoCapitalize="none" autoCorrect="off"
          prefix={prefix("@")} defaultValue={v.instagram} error={e.instagram} />
        <TextField label="TikTok" name="tiktok" placeholder="username" autoCapitalize="none" autoCorrect="off"
          prefix={prefix("@")} defaultValue={v.tiktok} error={e.tiktok} />
        <TextField label="Website" name="website" placeholder="yourshop.ng" inputMode="url" autoCapitalize="none" autoCorrect="off"
          prefix={prefix("https://")} defaultValue={v.website} error={e.website} />
      </div>
      <ActionBar>
        <Button type="submit" full disabled={pending}>{pending ? "Saving…" : "Save and continue"}</Button>
      </ActionBar>
    </form>
  );
}
