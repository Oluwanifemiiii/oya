/** Icons that sit on the tag, as 24px line paths. */
const ICONS = {
  tag: "M12 2H2v10l9.3 9.3a2 2 0 0 0 2.8 0l7.2-7.2a2 2 0 0 0 0-2.8zM7 7h.01",
  store: "M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9a3 3 0 0 0 6 0a3 3 0 0 0 6 0a3 3 0 0 0 6 0M9 20v-5h6v5",
  search: "M11 3a8 8 0 1 0 0 16a8 8 0 1 0 0-16M21 21l-4.3-4.3",
  clock: "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M12 6v6l4 2",
} as const;

/**
 * The orange tag on its string, from the design files (Become a seller, Profile, 404). Tokens only.
 * Sits on cream: the string and icon are ink.
 */
export function TagArt({ icon, width = 96 }: { icon: keyof typeof ICONS; width?: number }) {
  return (
    <svg viewBox="0 0 160 110" width={width} height={Math.round((width * 110) / 160)} aria-hidden="true" className="block shrink-0">
      <path d="M6 18 Q34 10 52 44" fill="none" className="stroke-ink" strokeWidth="3.5" strokeLinecap="round" />
      <g transform="rotate(-8 95 60)">
        <path d="M48 28 H140 Q150 28 150 38 V82 Q150 92 140 92 H48 L26 60 Z" className="fill-oya" />
        <circle cx="52" cy="60" r="7" className="fill-cream" />
        <g transform="translate(82 36) scale(2)" fill="none" className="stroke-ink" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d={ICONS[icon]} />
        </g>
      </g>
    </svg>
  );
}
