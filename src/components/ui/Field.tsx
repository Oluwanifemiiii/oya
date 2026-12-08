"use client";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/* Inputs sit inside a shell so prefixes (+234) and buttons (show password) share the border and focus ring. */
// One border style per state. cn() only joins classes, so stacking e.g. border-line and border-error
// lets CSS order decide which wins (the error border never showed).
const shellBase = "flex min-h-12 items-center rounded-md";
const shellNormal = "border border-line bg-surface-2 px-3.5 focus-within:border-2 focus-within:border-oya focus-within:px-[13px]";
const shellError = "border-2 border-error bg-surface-2 px-[13px]";
const shellDisabled = "border border-surface-3 bg-surface-1 px-3.5";
const input = "h-[46px] min-w-0 flex-1 border-0 bg-transparent p-0 text-base text-text outline-none placeholder:text-text-3 disabled:text-text-disabled";

type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
};

function Message({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  if (error) {
    return (
      <span id={id} role="alert" className="flex items-start gap-1.5 text-[13px] leading-[18px] text-error">
        <Icon name="alert" size={16} className="mt-px shrink-0" />{error}
      </span>
    );
  }
  return hint ? <span id={id} className="text-xs leading-4 text-text-3">{hint}</span> : null;
}

/** Label above, hint or error below. The error replaces the hint and is announced. */
export function TextField({ label, hint, error, className, prefix, suffix, id, disabled, ...rest }:
  FieldProps & Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix">) {
  const auto = useId();
  const fid = id ?? auto;
  const msgId = `${fid}-msg`;
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={fid} className={cn("text-sm font-medium", disabled ? "text-text-disabled" : "text-text")}>{label}</label>
      <div className={cn(shellBase, disabled ? shellDisabled : error ? shellError : shellNormal)}>
        {prefix}
        <input id={fid} disabled={disabled} aria-invalid={!!error || undefined}
          aria-describedby={hint || error ? msgId : undefined} className={input} {...rest} />
        {suffix}
      </div>
      <Message id={msgId} hint={hint} error={error} />
    </div>
  );
}

export function PasswordField(props: FieldProps & Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix" | "type">) {
  const [show, setShow] = useState(false);
  return (
    <TextField {...props} type={show ? "text" : "password"}
      suffix={
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show} className="-mr-2.5 flex h-11 w-11 items-center justify-center text-text-2">
          <Icon name={show ? "eyeOff" : "eye"} size={20} />
        </button>
      } />
  );
}

/** Nigerian mobile with a fixed +234 prefix. Accepts 0809..., 809... or +234... and the server normalises. */
export function PhoneField(props: FieldProps & Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix" | "type">) {
  return (
    <TextField {...props} type="tel" inputMode="tel" autoComplete="tel-national"
      prefix={<span className="mr-2.5 border-r border-line pr-2.5 text-base text-text-2">+234</span>} />
  );
}

export function SelectField({ label, hint, error, className, id, children, ...rest }: FieldProps & React.SelectHTMLAttributes<HTMLSelectElement>) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={fid} className="text-sm font-medium text-text">{label}</label>
      <div className="relative">
        <select id={fid} aria-invalid={!!error || undefined}
          className={cn("h-12 w-full appearance-none rounded-md bg-surface-2 pr-11 text-base text-text outline-none",
            error ? "border-2 border-error pl-[13px]" : "border border-line pl-3.5 focus:border-2 focus:border-oya focus:pl-[13px]")} {...rest}>{children}</select>
        <Icon name="chevD" size={20} className="pointer-events-none absolute right-3.5 top-3.5 text-text-2" />
      </div>
      <Message id={`${fid}-msg`} hint={hint} error={error} />
    </div>
  );
}

export function Checkbox({ children, error, className, ...rest }: { children: React.ReactNode; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label className="flex min-h-11 items-start gap-3 text-sm leading-5 text-text-2">
        <input type="checkbox" className="m-0 h-5 w-5 shrink-0 accent-oya" aria-invalid={!!error || undefined} {...rest} />
        <span>{children}</span>
      </label>
      {error && <span role="alert" className="flex items-start gap-1.5 text-[13px] leading-[18px] text-error"><Icon name="alert" size={16} className="mt-px shrink-0" />{error}</span>}
    </div>
  );
}
