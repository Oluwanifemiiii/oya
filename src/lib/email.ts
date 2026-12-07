import "server-only";

/** Transactional email via Resend's HTTP API (no SDK needed). */
export async function sendEmail(to: string, subject: string, text: string): Promise<void> {
  if (!process.env.RESEND_API_KEY && process.env.NODE_ENV !== "production") {
    console.log(`\n[dev email] to ${to}\n  ${subject}\n  ${text}\n`); // no key in dev: print instead of sending
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.EMAIL_FROM, to, subject, text }),
  });
  if (!res.ok) throw new Error(`Resend failed: ${res.status}`);
}
