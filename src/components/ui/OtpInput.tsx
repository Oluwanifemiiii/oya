"use client";
import { useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Six single-digit boxes. Typing moves forward, Backspace moves back, pasting a code fills all six,
 * and iOS/Android SMS autofill lands in the first box via autocomplete="one-time-code".
 */
export function OtpInput({ value, onChange, invalid, length = 6, disabled }: {
  value: string; onChange: (v: string) => void; invalid?: boolean; length?: number; disabled?: boolean;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");

  const setAt = (i: number, d: string) => {
    const next = digits.slice();
    next[i] = d;
    onChange(next.join("").slice(0, length));
  };

  const fill = (raw: string, from = 0) => {
    const clean = raw.replace(/\D/g, "").slice(0, length - from);
    if (!clean) return;
    const next = digits.slice();
    clean.split("").forEach((c, k) => { next[from + k] = c; });
    onChange(next.join(""));
    refs.current[Math.min(from + clean.length, length - 1)]?.focus();
  };

  return (
    <div className="grid grid-cols-6 gap-2">
      {digits.map((d, i) => (
        <input key={i} ref={(el) => { refs.current[i] = el; }} aria-label={`Digit ${i + 1}`} value={d}
          inputMode="numeric" autoComplete={i === 0 ? "one-time-code" : "off"} maxLength={length}
          disabled={disabled} aria-invalid={invalid || undefined}
          // Select on focus so typing over a filled box replaces its digit (retyping after a wrong code).
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "");
            // One new digit next to the old one (selection lost): keep the new one.
            if (v.length === 2 && d && v.includes(d)) {
              setAt(i, v[0] === d ? v[1] : v[0]);
              if (i < length - 1) refs.current[i + 1]?.focus();
              return;
            }
            if (v.length > 1) return fill(v, i);
            setAt(i, v);
            if (v && i < length - 1) refs.current[i + 1]?.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus();
            if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
            if (e.key === "ArrowRight" && i < length - 1) refs.current[i + 1]?.focus();
          }}
          onPaste={(e) => { e.preventDefault(); fill(e.clipboardData.getData("text"), i); }}
          className={cn("h-14 w-full rounded-md border bg-surface-2 text-center text-[22px] font-semibold text-text outline-none",
            invalid ? "border-2 border-error" : "border-line focus:border-2 focus:border-oya")} />
      ))}
    </div>
  );
}
