import "server-only";

/**
 * Plain SMS send through Termii. Better Auth generates and checks the code; Termii only delivers it.
 * Endpoint and fields follow Termii's "Send message" API. CHECK against developers.termii.com before going live.
 */
const BASE = process.env.TERMII_BASE_URL ?? "https://api.ng.termii.com";

export async function sendSms(phoneE164: string, message: string): Promise<void> {
  if (!process.env.TERMII_API_KEY && process.env.NODE_ENV !== "production") {
    console.log(`\n[dev sms] to ${phoneE164}: ${message}\n`); // no key in dev: print instead of sending
    return;
  }
  const res = await fetch(`${BASE}/api/sms/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: process.env.TERMII_API_KEY,
      to: phoneE164.replace("+", ""),
      from: process.env.TERMII_SENDER_ID ?? "Oya",
      sms: message,
      type: "plain",
      channel: "dnd", // DND route so codes reach numbers on Do-Not-Disturb
    }),
  });
  if (!res.ok) throw new Error(`Termii send failed: ${res.status}`);
}

export { toE164NG } from "@/lib/phone";
