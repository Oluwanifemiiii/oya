/**
 * Pages that are linked from the app but not built yet. One list, used everywhere:
 * - the middleware shows /soon (a designed "coming soon" screen) instead of a 404 for these paths,
 * - menus and the footer hide them or tag them "Soon".
 * When a page ships, delete its entry here, or the middleware will keep covering the new page.
 */
export const COMING_SOON: Record<string, { title: string; body: string }> = {
  "/explore": { title: "Explore opens soon", body: "Browse by category, size, brand and price once the first listings are in." },
  "/search": { title: "Search opens soon", body: "Search every listing on Oya once the first items are in." },
  "/favourites": { title: "Favourites open soon", body: "Tap the heart on any listing to save it here." },
  "/reels": { title: "Reels open soon", body: "Short videos from creators and shops, after buying and selling are running." },
  "/inbox": { title: "Messages open soon", body: "Chat with sellers about an item, and with Oya Support about anything else." },
  "/orders": { title: "Orders open soon", body: "Everything you buy and sell on Oya will be tracked here." },
  "/wallet": { title: "Your wallet opens soon", body: "Money from your sales and your payouts to your bank will show here." },
  "/addresses": { title: "Addresses open soon", body: "Save delivery addresses here for faster checkout." },
  "/sell/listings": { title: "Listings open soon", body: "You'll manage the items you list here." },
  "/settings/notifications": { title: "Notification settings open soon", body: "Choose which messages and order updates reach you, and how." },
  "/help": { title: "Help centre opens soon", body: "Short guides on buying, selling, delivery and Buyer Protection." },
  "/support": { title: "Oya Support opens soon", body: "A separate chat with Oya for accounts, payments, orders and problems." },
  "/buyer-protection": { title: "Buyer Protection page opens soon", body: "What's covered, how to report a problem, and when sellers are paid." },
  "/fees": { title: "Fees page opens soon", body: "The service fee, explained with a worked example in naira." },
  "/about": { title: "About Oya opens soon", body: "Who's behind Oya and why it's here." },
  "/safety": { title: "Safety tips open soon", body: "How to spot scams and keep your account and money safe." },
  "/cookies": { title: "Cookie notice opens soon", body: "Which cookies Oya uses and why." },
  "/seller-policy": { title: "Seller Policy opens soon", body: "What you can sell, and how to describe items and faults." },
  "/delivery-policy": { title: "Delivery Policy opens soon", body: "Delivery areas, rates, and proof of delivery." },
  "/community-guidelines": { title: "Community Guidelines open soon", body: "How to treat other people on Oya." },
  "/prohibited-items": { title: "Prohibited items list opens soon", body: "Things that can't be sold on Oya." },
};

/** The coming-soon entry for a path, matching sub-paths too (/explore?category=women, /orders/123). */
export function comingSoon(path: string) {
  const key = Object.keys(COMING_SOON).find((p) => path === p || path.startsWith(`${p}/`));
  return key ? COMING_SOON[key] : null;
}

export const isLive = (href: string) => !comingSoon(href.split(/[?#]/)[0]);

export type SiteLink = { label: string; href: string };

export const POLICIES: SiteLink[] = [
  { label: "Terms of Use", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Seller Policy", href: "/seller-policy" },
  { label: "Delivery Policy", href: "/delivery-policy" },
  { label: "Community Guidelines", href: "/community-guidelines" },
];

export const SITE_NAV: SiteLink[] = [
  { label: "Buyer Protection", href: "/buyer-protection" },
  { label: "Fees", href: "/fees" },
  { label: "Help", href: "/help" },
  { label: "About", href: "/about" },
];

export const FOOTER_COLUMNS: { title: string; links: SiteLink[] }[] = [
  {
    title: "Oya",
    links: [
      { label: "About Oya", href: "/about" },
      { label: "Contact", href: "/help" },
      { label: "Sell on Oya", href: "/sell" },
      { label: "Fees", href: "/fees" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Help centre", href: "/help" },
      { label: "Buyer Protection", href: "/buyer-protection" },
      { label: "Safety tips", href: "/safety" },
      { label: "Chat with Oya Support", href: "/support" },
    ],
  },
  { title: "Policies", links: [...POLICIES, { label: "Prohibited items", href: "/prohibited-items" }] },
  { title: "Cookies", links: [{ label: "Cookie notice", href: "/cookies" }] },
];

export const liveOnly = (links: SiteLink[]) => links.filter((l) => isLive(l.href));
