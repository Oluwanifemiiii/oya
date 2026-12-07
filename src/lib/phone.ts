/** Normalise Nigerian mobile numbers: 0803..., 803..., 234803..., +234 803... -> +234803... */
export function toE164NG(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  const local = digits.startsWith("234") ? digits.slice(3) : digits.startsWith("0") ? digits.slice(1) : digits;
  return /^[789][01]\d{8}$/.test(local) ? `+234${local}` : null;
}

/** +2348095512034 -> +234 809 551 2034 */
export const formatNG = (e164: string) => e164.replace(/^\+234(\d{3})(\d{3})(\d{4})$/, "+234 $1 $2 $3");

export const looksLikePhone = (v: string) => /^[+\d\s()-]{7,}$/.test(v.trim());
