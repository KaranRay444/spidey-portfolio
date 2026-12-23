// Original spider emblem drawn for this site. No third-party artwork.
export default function SpiderEmblem({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Spider emblem">
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="M26 28 L10 14" />
        <path d="M24 35 L6 32" />
        <path d="M25 43 L11 54" />
        <path d="M38 28 L54 14" />
        <path d="M40 35 L58 32" />
        <path d="M39 43 L53 54" />
      </g>
      <ellipse cx="32" cy="40" rx="7.5" ry="11" fill="currentColor" />
      <circle cx="32" cy="25" r="5.5" fill="currentColor" />
    </svg>
  );
}
