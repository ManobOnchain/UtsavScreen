import type {StickerId} from '../types';

interface StickerArtProps {
  stickerId: StickerId;
  accentColor: string;
  className?: string;
}

export function StickerArt({stickerId, accentColor, className = 'w-12 h-12'}: StickerArtProps) {
  if (stickerId === 'none') return null;

  switch (stickerId) {
    case 'trophy_award':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 12h24v16c0 7-5 12-12 12s-12-5-12-12V12Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M20 16h-7c0 8 3 12 7 13M44 16h7c0 8-3 12-7 13"
            stroke={accentColor}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path d="M32 40v10M22 54h20M26 50h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M32 18l2 4.2 4.6.6-3.3 3.2.8 4.6-4.1-2.2-4.1 2.2.8-4.6-3.3-3.2 4.6-.6L32 18Z"
            fill={accentColor}
          />
        </svg>
      );
    case 'medal_star':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M22 8l10 18L42 8" stroke={accentColor} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M16 8l10 18M48 8L38 26" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="39" r="14" stroke="currentColor" strokeWidth="2.4" />
          <path
            d="M32 30l2.6 5.4 6 .8-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.3-4.2 6-.8L32 30Z"
            fill={accentColor}
          />
        </svg>
      );
    case 'sports_ball':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="2.4" />
          <path
            d="M32 21l9 6.5-3.4 10.5H26.4L23 27.5 32 21Z"
            stroke={accentColor}
            strokeWidth="2.3"
            fill={accentColor}
            fillOpacity="0.22"
            strokeLinejoin="round"
          />
          <path
            d="M32 12v9M13 26l10 1.5M51 26l-10 1.5M20 49l6.4-11M44 49l-6.4-11"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'wedding_rings':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="25" cy="36" r="13" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="39" cy="36" r="13" stroke={accentColor} strokeWidth="2.5" />
          <path
            d="M39 16l4 5-4 4-4-4 4-5Z"
            fill={accentColor}
          />
          <path d="M32 12l1.5 3.5L37 17l-3.5 1.5L32 22l-1.5-3.5L27 17l3.5-1.5L32 12Z" fill="currentColor" />
        </svg>
      );
    case 'briefcase_hire':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="20" width="44" height="30" rx="5" stroke="currentColor" strokeWidth="2.4" />
          <path d="M24 20v-5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5" stroke="currentColor" strokeWidth="2.3" />
          <path d="M10 33h44" stroke={accentColor} strokeWidth="2.2" />
          <rect x="28" y="30" width="8" height="7" rx="1.5" fill={accentColor} />
        </svg>
      );
    case 'quote_spark':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 34c0-9 5-16 14-18v7c-5 1-7 5-7 10h7v14H14V34Zm22 0c0-9 5-16 14-18v7c-5 1-7 5-7 10h7v14H36V34Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M32 10l1.8 4L38 15.8 34 17.6 32 22l-2-4.4-4-1.8 4-1.8 2-4Z" fill={accentColor} />
        </svg>
      );
    case 'vote_stamp':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="28" width="40" height="24" rx="4" stroke="currentColor" strokeWidth="2.4" />
          <path d="M22 28V20c0-4 4-8 10-8s10 4 10 8v8" stroke="currentColor" strokeWidth="2.4" />
          <path d="M22 36h20" stroke={accentColor} strokeWidth="2.6" strokeLinecap="round" />
          <path
            d="M25 44l5 4 9-9"
            stroke={accentColor}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'rising_sun':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M10 44h44" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <path
            d="M18 44a14 14 0 0 1 28 0"
            fill={accentColor}
            opacity="0.25"
            stroke={accentColor}
            strokeWidth="2.4"
          />
          <path
            d="M32 14v8M16 21l5 5M48 21l-5 5M10 34l6 2M54 34l-6 2"
            stroke={accentColor}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'microphone':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="24" y="10" width="16" height="26" rx="8" stroke="currentColor" strokeWidth="2.4" />
          <path
            d="M16 28a16 16 0 0 0 32 0"
            stroke={accentColor}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M32 44v10M22 54h20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'handshake':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 26l10-8 10 8 8-6 16 8-6 12-12 8-14-8-12-14Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M24 30l8 6 8-6"
            stroke={accentColor}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'open_book':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 18c8-3 16-2 22 4 6-6 14-7 22-4v28c-8-3-16-2-22 4-6-6-14-7-22-4V18Z"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M32 22v28" stroke={accentColor} strokeWidth="2.3" />
        </svg>
      );
    case 'torch':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 8c6 7 8 13 0 20-8-7-6-13 0-20Z" fill={accentColor} />
          <path d="M22 28h20l-4 8H26l-4-8Z" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M28 36l2 20h4l2-20" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
        </svg>
      );
    case 'cake':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M22 14c0-3 2-5 2-7 0 2 2 4 2 7a2 2 0 1 1-4 0Z" fill={accentColor} />
          <path d="M32 11c0-3 2-5 2-7 0 2 2 4 2 7a2 2 0 1 1-4 0Z" fill={accentColor} />
          <path d="M42 14c0-3 2-5 2-7 0 2 2 4 2 7a2 2 0 1 1-4 0Z" fill={accentColor} />
          <rect x="21" y="18" width="2" height="8" rx="1" fill="currentColor" opacity="0.8" />
          <rect x="31" y="15" width="2" height="11" rx="1" fill="currentColor" opacity="0.8" />
          <rect x="41" y="18" width="2" height="8" rx="1" fill="currentColor" opacity="0.8" />
          <rect x="14" y="26" width="36" height="12" rx="4" stroke="currentColor" strokeWidth="2.2" />
          <path
            d="M14 32c4 3 8 3 12 0s8-3 12 0 8 3 12 0"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect x="10" y="38" width="44" height="14" rx="4" stroke="currentColor" strokeWidth="2.2" />
          <path d="M8 56h48" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'crescent_lantern':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M39 11a18 18 0 1 0 14 28 14 14 0 1 1-14-28Z"
            fill={accentColor}
            opacity="0.9"
          />
          <path
            d="M48 15l1.6 3.6 3.9.4-2.9 2.6.8 3.9-3.4-2-3.4 2 .8-3.9-2.9-2.6 3.9-.4L48 15Z"
            fill="currentColor"
          />
          <path d="M20 12v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M14 24l6-4 6 4v14l-6 5-6-5V24Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="31" r="2.5" fill={accentColor} />
        </svg>
      );
    case 'diya_lotus':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 10c4 6 6 10 0 16-6-6-4-10 0-16Z" fill={accentColor} />
          <path
            d="M14 34c6 0 12 4 18 12 6-8 12-12 18-12-2 10-8 16-18 16S16 44 14 34Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M20 34c2-6 6-10 12-11 6 1 10 5 12 11"
            stroke={accentColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M18 54h28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'grad_cap':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 26l24-11 24 11-24 11-24-11Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M18 31v12c0 4 6.5 7 14 7s14-3 14-7V31"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M52 28v15" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="52" cy="45" r="3" fill={accentColor} />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 46L14 22l11 11 7-15 7 15 11-11 4 24H10Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="14" r="2.5" fill={accentColor} />
          <circle cx="14" cy="19" r="2" fill={accentColor} />
          <circle cx="50" cy="19" r="2" fill={accentColor} />
          <path d="M12 52h40" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'bouquet':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="22" r="7" stroke={accentColor} strokeWidth="2.2" />
          <circle cx="39" cy="21" r="7" stroke="currentColor" strokeWidth="2.2" />
          <circle
            cx="32"
            cy="30"
            r="7"
            fill={accentColor}
            opacity="0.25"
            stroke={accentColor}
            strokeWidth="2.2"
          />
          <path d="M22 36l10 18 10-18" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M26 44h12" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'coffee_plate':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="34" r="18" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="32" cy="34" r="11" stroke={accentColor} strokeWidth="2" strokeDasharray="4 3" />
          <path d="M18 14v10M15 14v5M21 14v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M46 14v12" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'starburst':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 8l5.5 16.5L54 30l-16.5 5.5L32 52l-5.5-16.5L10 30l16.5-5.5L32 8Z"
            stroke={accentColor}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="30" r="4" fill="currentColor" />
        </svg>
      );
    case 'ribbon_gift':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="24" width="40" height="8" rx="2" stroke="currentColor" strokeWidth="2.2" />
          <rect x="15" y="32" width="34" height="20" rx="2" stroke="currentColor" strokeWidth="2.2" />
          <path d="M32 24v28" stroke={accentColor} strokeWidth="2.6" />
          <path
            d="M32 24c-6 0-11-4-11-8 0-3 3-5 6-4 3 1 5 6 5 12Zm0 0c6 0 11-4 11-8 0-3-3-5-6-4-3 1-5 6-5 12Z"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}
