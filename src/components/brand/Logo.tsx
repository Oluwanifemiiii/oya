/**
 * "The Tag" lockup, vector from the design system. Artwork only: never typeset the wordmark in a UI font.
 * onInk: string turns cream so it stays visible (app and web headers, 30 to 40px tall).
 * onCream: string in ink (welcome screen, marketing).
 */
export function Logo({ height = 32, surface = "ink", label = "Oya" }: { height?: number; surface?: "ink" | "cream"; label?: string }) {
  const string = surface === "ink" ? "#FDF3E7" : "#15110E";
  return (
    <svg viewBox="0 0 400 150" height={height} width={(height * 400) / 150} role="img" aria-label={label} className="block shrink-0">
      <g transform="rotate(-7 200 75)">
        <path d="M50 25 H370 Q385 25 385 40 V110 Q385 125 370 125 H50 L14 75 Z" fill="#FF5A1F" />
        <circle cx="92" cy="80" r="27" fill="#15110E" />
        <circle cx="92" cy="80" r="11" fill="#FDF3E7" />
        <path d="M132 60 L150 87 M172 60 L142 118" fill="none" stroke="#15110E" strokeWidth="15" strokeLinecap="round" />
        <circle cx="205" cy="83" r="17" fill="none" stroke="#15110E" strokeWidth="14" />
        <path d="M226 60 V104" fill="none" stroke="#15110E" strokeWidth="14" strokeLinecap="round" />
        <circle cx="250" cy="100" r="7" fill="#FDF3E7" />
        <path d="M285 84 A11 11 0 1 0 285 97" fill="none" stroke="#15110E" strokeWidth="8" strokeLinecap="round" />
        <circle cx="305" cy="90" r="11" fill="none" stroke="#15110E" strokeWidth="8" />
        <path d="M326 102 V86 M326 91 Q326 80 335 80 Q344 80 344 90 V102 M344 90 Q344 80 353 80 Q362 80 362 90 V102" fill="none" stroke="#15110E" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 34 Q58 36 95 84" fill="none" stroke={string} strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** App icon: the eyelet on an orange rounded square. Also the favicon (src/app/icon.svg). */
export function AppIcon({ size = 44 }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="Oya app icon" className="block shrink-0">
      <rect width="100" height="100" rx="22" fill="#FF5A1F" />
      <path d="M4 4 Q30 8 52 50" fill="none" stroke="#15110E" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="56" cy="56" r="25" fill="#15110E" />
      <circle cx="56" cy="56" r="10" fill="#FDF3E7" />
      <path d="M51 48 L57 58" fill="none" stroke="#15110E" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Loading: the eyelet turns. One slow turn every 1.4s (4s with reduced motion).
 * Never more than one on screen. Feeds use skeletons instead.
 */
export function EyeletLoader({ size = 40, label = "Loading" }: { size?: 24 | 40 | 64; label?: string }) {
  const inner = Math.round(size * 0.78);
  return (
    <span role="status" aria-label={label} className="inline-flex shrink-0 items-center justify-center rounded-full bg-oya" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={inner} height={inner} aria-hidden="true" className="animate-eyelet">
        <circle cx="50" cy="50" r="40" fill="#15110E" />
        <circle cx="50" cy="50" r="16" fill="#FDF3E7" />
        <path d="M43 38 L52 54" fill="none" stroke="#15110E" strokeWidth="7" strokeLinecap="round" />
      </svg>
    </span>
  );
}
