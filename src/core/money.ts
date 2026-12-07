/** All money is integer kobo. Never use floats for money. */
export type Kobo = number & { readonly __brand: "kobo" };

export const kobo = (n: number): Kobo => {
  if (!Number.isInteger(n)) throw new Error(`Kobo must be an integer, got ${n}`);
  return n as Kobo;
};

export const formatNaira = (k: Kobo) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 0, maximumFractionDigits: 2 })
    .format(k / 100);

export type ServiceFeeSetting = { percent: number; fixed_kobo: number; cap_kobo: number };

/** Buyer service fee: percent of item + fixed, capped. Rounded to the nearest kobo. */
export function serviceFee(item: Kobo, s: ServiceFeeSetting): Kobo {
  const raw = Math.round((item * s.percent) / 100) + s.fixed_kobo;
  return kobo(Math.min(raw, s.cap_kobo));
}
