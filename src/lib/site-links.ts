/**
 * Every page the web header and footer link to (WebPolicy.dc.html / WebFooter.dc.html).
 * `live: false` pages aren't built yet and are left out of menus, so visitors never land on a 404.
 * Flip a flag when its page ships.
 */
export type SiteLink = { label: string; href: string; live: boolean };

export const POLICIES: SiteLink[] = [
  { label: "Terms of Use", href: "/terms", live: true },
  { label: "Privacy Policy", href: "/privacy", live: true },
  { label: "Seller Policy", href: "/seller-policy", live: false },
  { label: "Delivery Policy", href: "/delivery-policy", live: false },
  { label: "Community Guidelines", href: "/community-guidelines", live: false },
];

export const SITE_NAV: SiteLink[] = [
  { label: "Buyer Protection", href: "/buyer-protection", live: false },
  { label: "Fees", href: "/fees", live: false },
  { label: "Help", href: "/help", live: false },
  { label: "About", href: "/about", live: false },
];

export const FOOTER_COLUMNS: { title: string; links: SiteLink[] }[] = [
  {
    title: "Oya",
    links: [
      { label: "About Oya", href: "/about", live: false },
      { label: "Contact", href: "/help", live: false },
      { label: "Sell on Oya", href: "/sell", live: true },
      { label: "Fees", href: "/fees", live: false },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Help centre", href: "/help", live: false },
      { label: "Buyer Protection", href: "/buyer-protection", live: false },
      { label: "Safety tips", href: "/safety", live: false },
      { label: "Chat with Oya Support", href: "/support", live: false },
    ],
  },
  {
    title: "Policies",
    links: [...POLICIES, { label: "Prohibited items", href: "/prohibited-items", live: false }],
  },
  {
    title: "Cookies",
    links: [{ label: "Cookie notice", href: "/cookies", live: false }],
  },
];

export const liveOnly = (links: SiteLink[]) => links.filter((l) => l.live);
