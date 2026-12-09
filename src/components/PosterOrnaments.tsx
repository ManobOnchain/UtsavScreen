import type {DesignStyleId, PosterCategory, ThemeArtStyle} from '../types';

interface PosterOrnamentsProps {
  category: PosterCategory;
  designStyle?: DesignStyleId;
  artStyle?: ThemeArtStyle;
  accent: string;
  border: string;
  tvMode?: boolean;
}

export function PosterOrnaments({
  category,
  designStyle = 'editorial_split',
  artStyle = 'standard',
  accent,
  border,
  tvMode,
}: PosterOrnamentsProps) {
  const hasBespokeFrame =
    artStyle === 'gatsby_deco' ||
    artStyle === 'neon_night' ||
    artStyle === 'chalkboard_sketch' ||
    artStyle === 'comic_pop' ||
    artStyle === 'watercolor_floral' ||
    artStyle === 'tropical_emerald' ||
    artStyle === 'tropical_palm' ||
    artStyle === 'rustic_burlap' ||
    artStyle === 'cork_pinboard' ||
    artStyle === 'slate_pinboard' ||
    artStyle === 'birthday_pastel_pinboard' ||
    artStyle === 'kitchen_chalkboard' ||
    artStyle === 'cafe_pinboard' ||
    artStyle === 'shop_promo_burst' ||
    artStyle === 'bistro_grill' ||
    artStyle === 'aero_gloss_wave' ||
    artStyle === 'swiss_grid_atelier' ||
    designStyle === 'pinboard_bulletin';

  const isFiligree =
    !hasBespokeFrame &&
    (designStyle === 'royal_arch_crest' ||
      category === 'anniversary' ||
      category === 'festival' ||
      category === 'wedding_invite');
  const isArchitectural =
    !hasBespokeFrame &&
    (designStyle === 'editorial_split' ||
      designStyle === 'magazine_cover_bleed' ||
      category === 'graduation' ||
      category === 'welcome' ||
      category === 'company_ad' ||
      category === 'banner_notice' ||
      category === 'hiring_admission' ||
      category === 'quote_motivation' ||
      category === 'live_schedule' ||
      category === 'clinic_wellness' ||
      category === 'gym_fitness' ||
      category === 'real_estate');
  const isRibbonBanner =
    designStyle === 'ribbon_certificate' ||
    category === 'election' ||
    category === 'employee_month' ||
    category === 'sports_event';

  return (
    <>
      {/* Outer & Inner Graphic Print Border Frame */}
      {designStyle !== 'magazine_cover_bleed' && !hasBespokeFrame && (
        <>
          <div
            className="pointer-events-none absolute inset-2 sm:inset-3.5 rounded-xl border"
            style={{borderColor: border}}
            aria-hidden="true"
          />
          <div
            className={`pointer-events-none absolute rounded-lg border ${
              designStyle === 'ribbon_certificate'
                ? 'inset-3.5 sm:inset-5 opacity-70 border-2'
                : 'inset-3.5 sm:inset-5 opacity-40'
            }`}
            style={{borderColor: accent}}
            aria-hidden="true"
          />
        </>
      )}

      {/* Swiss Bauhaus Geometric Blocks */}
      {designStyle === 'bauhaus_modular' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="24" height="800" fill={accent} opacity="0.9" />
          <circle cx="1120" cy="110" r="140" fill={accent} opacity="0.16" />
          <rect x="920" y="760" width="280" height="40" fill={accent} opacity="0.7" />
        </svg>
      )}

      {/* Gala Spotlight Halo Rings */}
      {designStyle === 'gala_spotlight_frame' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="600"
            cy="360"
            r="340"
            stroke={accent}
            strokeWidth="1.5"
            strokeDasharray="8 8"
            className="anim-spin-slow"
          />
          <circle
            cx="600"
            cy="360"
            r="270"
            stroke={accent}
            strokeWidth="1"
            opacity="0.6"
            className="anim-glow-breathe"
          />
          <path d="M80 400 H220 M980 400 H1120" stroke={accent} strokeWidth="1.5" opacity="0.7" />
        </svg>
      )}

      {/* Swiss Diagonal Geometric Sash */}
      {designStyle === 'swiss_diagonal_bold' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,0 520,0 320,160 0,160" fill={accent} opacity="0.18" />
          <polygon points="0,0 360,0 240,80 0,80" fill={accent} opacity="0.45" />
          <polygon points="1200,800 820,800 980,660 1200,660" fill={accent} opacity="0.22" />
          <path d="M22 34 H46 M34 22 V46 M1154 34 H1178 M1166 22 V46 M22 766 H46 M34 754 V778 M1154 766 H1178 M1166 754 V778" stroke={accent} strokeWidth="2" opacity="0.65" />
        </svg>
      )}

      {/* Royal Arch Halo Curve */}
      {designStyle === 'royal_arch_crest' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 800 1000"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M80 940 V360 C80 140 220 60 400 60 C580 60 720 140 720 360 V940"
            stroke={accent}
            strokeWidth="2"
          />
          <path
            d="M110 920 V370 C110 180 235 95 400 95 C565 95 690 180 690 370 V920"
            stroke={accent}
            strokeWidth="1"
            strokeDasharray="6 6"
          />
        </svg>
      )}

      {/* Neon Cyber Stage Animated Perimeter & HUD Crosshairs */}
      {designStyle === 'neon_cyber_stage' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="18"
            y="18"
            width="1164"
            height="764"
            rx="22"
            stroke={accent}
            strokeWidth="2.4"
            strokeDasharray="36 16 10 16"
            opacity="0.72"
            className="anim-dash-flow"
          />
          <g stroke={accent} strokeWidth="2.6" className="anim-glow-breathe">
            <path d="M24 88 V24 H88" />
            <path d="M1112 24 H1176 V88" />
            <path d="M24 712 V776 H88" />
            <path d="M1112 776 H1176 V712" />
          </g>
          <circle cx="1105" cy="95" r="78" stroke={accent} strokeWidth="1.6" opacity="0.35" className="anim-sonar-ring" />
          <line x1="60" y1="68" x2="260" y2="68" stroke={accent} strokeWidth="2" opacity="0.55" />
        </svg>
      )}

      {/* Aurora Glass & Wave Floating Luminous Horizon */}
      {designStyle === 'aurora_glass_wave' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="aurora-mesh-a" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.38" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="240" cy="180" r="260" fill="url(#aurora-mesh-a)" className="anim-aurora-wave" />
          <circle
            cx="960"
            cy="610"
            r="290"
            fill="url(#aurora-mesh-a)"
            className="anim-aurora-wave"
            style={{animationDelay: '2.5s'}}
          />
          <path
            d="M0 640 Q 320 560 620 635 T 1200 600 L 1200 800 L 0 800 Z"
            fill={accent}
            opacity="0.09"
          />
          <path
            d="M0 650 Q 320 570 620 645 T 1200 610"
            fill="none"
            stroke={accent}
            strokeWidth="1.6"
            opacity="0.35"
          />
        </svg>
      )}

      {/* Dynamic LED Billboard Pro Sweeping Spotlight Grid */}
      {designStyle === 'dynamic_billboard_pro' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,0 1200,0 1200,82 0,136" fill={accent} opacity="0.16" />
          <polygon points="0,0 740,0 560,64 0,64" fill={accent} opacity="0.32" />
          <rect
            x="22"
            y="22"
            width="1156"
            height="756"
            rx="16"
            fill="none"
            stroke={accent}
            strokeWidth="2"
            strokeDasharray="18 14"
            opacity="0.52"
            className="anim-dash-flow"
          />
          <g className="anim-chevron-slide" stroke={accent} strokeWidth="3" fill="none" strokeLinecap="round">
            <path d="M980 40 L994 50 L980 60" />
            <path d="M1002 40 L1016 50 L1002 60" opacity="0.7" />
            <path d="M1024 40 L1038 50 L1024 60" opacity="0.4" />
          </g>
        </svg>
      )}

      {/* Luxury 3D Floating Gala Card Orbit Halo & Sparkles */}
      {designStyle === 'luxury_kinetic_card' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="600"
            cy="400"
            r="360"
            stroke={accent}
            strokeWidth="1.4"
            strokeDasharray="10 12"
            opacity="0.45"
            className="anim-spin-slow"
          />
          <circle
            cx="600"
            cy="400"
            r="300"
            stroke={accent}
            strokeWidth="1"
            opacity="0.3"
            className="anim-glow-breathe"
          />
          {[
            [110, 140, 0],
            [1090, 150, 0.7],
            [120, 660, 1.3],
            [1080, 650, 0.4],
          ].map(([sx, sy, d], idx) => (
            <path
              key={`lk-${idx}`}
              d={`M${sx} ${Number(sy) - 9} L${Number(sx) + 2.5} ${Number(sy) - 2.5} L${Number(sx) + 9} ${sy} L${Number(sx) + 2.5} ${Number(sy) + 2.5} L${sx} ${Number(sy) + 9} L${Number(sx) - 2.5} ${Number(sy) + 2.5} L${Number(sx) - 9} ${sy} L${Number(sx) - 2.5} ${Number(sy) - 2.5} Z`}
              fill={accent}
              className="anim-twinkle"
              style={{animationDelay: `${d}s`}}
            />
          ))}
        </svg>
      )}

      {/* Prism Spectrum Holographic Motion Geometry */}
      {designStyle === 'prism_spectrum_motion' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="880,0 1200,0 1200,420 680,140" fill={accent} opacity="0.14" className="anim-aurora-wave" />
          <polygon points="0,480 420,800 0,800" fill={accent} opacity="0.16" />
          <polygon
            points="920,40 1160,120 1020,300"
            fill="none"
            stroke={accent}
            strokeWidth="1.8"
            opacity="0.45"
            className="anim-tag-float"
          />
          <rect
            x="24"
            y="24"
            width="1152"
            height="752"
            rx="18"
            fill="none"
            stroke={accent}
            strokeWidth="1.6"
            strokeDasharray="16 12"
            opacity="0.4"
            className="anim-dash-flow"
          />
        </svg>
      )}

      {/* Cinema Spotlight Gala Theatrical Cones & Crown Frame */}
      {designStyle === 'cinema_curtain_gala' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="160,0 440,0 740,800 30,800" fill={accent} opacity="0.1" className="anim-promo-beam" />
          <polygon
            points="760,0 1040,0 1170,800 460,800"
            fill={accent}
            opacity="0.1"
            className="anim-promo-beam"
            style={{animationDelay: '2.4s'}}
          />
          <path d="M40 28 H1160" stroke={accent} strokeWidth="3" opacity="0.55" />
          <circle cx="600" cy="400" r="320" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.3" className="anim-glow-breathe" />
        </svg>
      )}

      {/* 3D Perspective Stage Ornaments */}
      {designStyle === 'perspective_3d_stage' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="600" cy="705" rx="440" ry="62" fill={accent} opacity="0.12" />
          <ellipse cx="600" cy="705" rx="340" ry="42" stroke={accent} strokeWidth="1.5" opacity="0.4" />
          <circle cx="960" cy="180" r="140" stroke={accent} strokeWidth="1.4" strokeDasharray="8 10" opacity="0.3" className="anim-spin-slow" />
        </svg>
      )}

      {/* Isometric 3D Stacked Backplates */}
      {designStyle === 'isometric_layered_cards' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <rect x="74" y="64" width="1080" height="690" rx="28" stroke={accent} strokeWidth="1.6" opacity="0.28" />
          <rect x="46" y="42" width="1080" height="690" rx="28" stroke={accent} strokeWidth="1.2" opacity="0.18" />
        </svg>
      )}

      {/* Swiss Kinetic Typography Rules */}
      {designStyle === 'kinetic_typography_poster' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <line x1="0" y1="92" x2="1200" y2="92" stroke={accent} strokeWidth="2.4" opacity="0.65" />
          <line x1="48" y1="0" x2="48" y2="800" stroke={accent} strokeWidth="1.4" opacity="0.3" />
          <rect x="1120" y="20" width="52" height="52" fill={accent} opacity="0.85" />
        </svg>
      )}

      {/* Minimal Gallery Museum Mat Board */}
      {designStyle === 'minimal_gallery_museum' && (
        <div
          className="pointer-events-none absolute inset-6 sm:inset-10 rounded-sm border-2 opacity-60"
          style={{borderColor: border}}
          aria-hidden="true"
        />
      )}

      {/* High-Impact Split Billboard Ad Block */}
      {designStyle === 'billboard_split_screen' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,0 560,0 440,800 0,800" fill={accent} opacity="0.18" />
          <line x1="560" y1="0" x2="440" y2="800" stroke={accent} strokeWidth="3" opacity="0.7" />
        </svg>
      )}

      {/* Campaign / Award / Certificate Top Sash */}
      {isRibbonBanner &&
        designStyle !== 'swiss_diagonal_bold' &&
        designStyle !== 'bauhaus_modular' && (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-0" aria-hidden="true">
            <div className="h-2 w-full" style={{backgroundColor: accent}} />
            <div className="h-1 w-full opacity-50" style={{backgroundColor: border}} />
          </div>
        )}

      {/* Prestige Certificate Corner Rosettes */}
      {designStyle === 'ribbon_certificate' && (
        <>
          {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => {
            const posClass =
              corner === 'tl'
                ? 'top-3 left-3 sm:top-4.5 sm:left-4.5'
                : corner === 'tr'
                  ? 'top-3 right-3 sm:top-4.5 sm:right-4.5'
                  : corner === 'bl'
                    ? 'bottom-3 left-3 sm:bottom-4.5 sm:left-4.5'
                    : 'bottom-3 right-3 sm:bottom-4.5 sm:right-4.5';
            return (
              <svg
                key={corner}
                viewBox="0 0 32 32"
                fill="none"
                className={`pointer-events-none absolute ${posClass} w-5 h-5 sm:w-6 sm:h-6`}
                aria-hidden="true"
              >
                <rect x="6" y="6" width="20" height="20" rx="3" stroke={accent} strokeWidth="1.8" />
                <circle cx="16" cy="16" r="4" fill={accent} />
              </svg>
            );
          })}
        </>
      )}

      {/* Employee of the Month & Sports Diagonal Accent Bars */}
      {(category === 'employee_month' || category === 'sports_event') &&
        designStyle !== 'split_sidebar_poster' && (
          <>
            <div
              className="pointer-events-none absolute bottom-0 left-0 h-2 w-1/3 opacity-85"
              style={{backgroundColor: accent}}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-0 right-0 h-2 w-1/3 opacity-40"
              style={{backgroundColor: accent}}
              aria-hidden="true"
            />
          </>
        )}

      {/* Birthday Festive Pennant & Starlight Glints */}
      {category === 'birthday' && designStyle !== 'split_sidebar_poster' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
          viewBox="0 0 1200 720"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 0 Q 300 80 600 22 Q 900 80 1160 0"
            stroke={accent}
            strokeWidth="1.6"
            strokeDasharray="6 6"
            opacity="0.55"
          />
          <path
            d="M110 118 L114 130 L126 134 L114 138 L110 150 L106 138 L94 134 L106 130 Z"
            fill={accent}
            className="anim-twinkle"
          />
          <path
            d="M1088 128 L1091 137 L1100 140 L1091 143 L1088 152 L1085 143 L1076 140 L1085 137 Z"
            fill={accent}
            className="anim-twinkle"
            style={{animationDelay: '1.1s'}}
          />
          <circle cx="220" cy="84" r="3" fill={accent} className="anim-twinkle" style={{animationDelay: '0.5s'}} />
          <circle cx="980" cy="86" r="3" fill={accent} className="anim-twinkle" style={{animationDelay: '1.6s'}} />
        </svg>
      )}

      {/* Anniversary, Wedding, Royal Arch & Festival Fine-Art Filigree Corners */}
      {isFiligree && designStyle !== 'ribbon_certificate' && designStyle !== 'swiss_diagonal_bold' && (
        <>
          {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => {
            const posClass =
              corner === 'tl'
                ? 'top-3 left-3 sm:top-4.5 sm:left-4.5'
                : corner === 'tr'
                  ? 'top-3 right-3 sm:top-4.5 sm:right-4.5 -scale-x-100'
                  : corner === 'bl'
                    ? 'bottom-3 left-3 sm:bottom-4.5 sm:left-4.5 -scale-y-100'
                    : 'bottom-3 right-3 sm:bottom-4.5 sm:right-4.5 -scale-100';
            return (
              <svg
                key={corner}
                viewBox="0 0 64 64"
                fill="none"
                className={`pointer-events-none absolute ${posClass} ${
                  tvMode ? 'w-12 h-12' : 'w-8 h-8 sm:w-10 sm:h-10'
                }`}
                aria-hidden="true"
              >
                <path
                  d="M4 44 V14 C4 8 8 4 14 4 H44"
                  stroke={accent}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M12 34 V18 C12 14 14 12 18 12 H34"
                  stroke={accent}
                  strokeWidth="1.3"
                  opacity="0.7"
                />
                <circle cx="12" cy="12" r="2.5" fill={accent} />
              </svg>
            );
          })}
        </>
      )}

      {/* Architectural Registration Marks */}
      {isArchitectural && !isFiligree && designStyle !== 'ribbon_certificate' && (
        <>
          {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => {
            const posClass =
              corner === 'tl'
                ? 'top-2.5 left-2.5 sm:top-3.5 sm:left-3.5'
                : corner === 'tr'
                  ? 'top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 -scale-x-100'
                  : corner === 'bl'
                    ? 'bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5 -scale-y-100'
                    : 'bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 -scale-100';
            return (
              <svg
                key={corner}
                viewBox="0 0 36 36"
                fill="none"
                className={`pointer-events-none absolute ${posClass} w-6 h-6 sm:w-7 sm:h-7`}
                aria-hidden="true"
              >
                <path d="M2 24 V2 H24" stroke={accent} strokeWidth="2.5" />
                <circle cx="8" cy="8" r="1.8" fill={accent} />
              </svg>
            );
          })}
        </>
      )}
    </>
  );
}

export function OfferSealBadge({
  label,
  accent,
  accentText,
  tvMode,
}: {
  label: string;
  accent: string;
  accentText: string;
  tvMode?: boolean;
}) {
  if (!label) return null;
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 anim-seal-float ${
        tvMode ? 'h-20 w-20 sm:h-24 sm:w-24' : 'h-14 w-14 sm:h-18 sm:w-18'
      }`}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full drop-shadow-lg"
        aria-hidden="true"
      >
        <path
          d="M50 3 L59 14 L73 9 L76 23 L90 25 L86 39 L97 48 L87 59 L92 73 L78 76 L76 90 L62 86 L53 97 L42 87 L28 92 L25 78 L11 76 L15 62 L4 53 L14 42 L9 28 L23 25 L25 11 L39 15 Z"
          fill={accent}
        />
        <circle
          cx="50"
          cy="50"
          r="35"
          fill="none"
          stroke={accentText}
          strokeWidth="1.5"
          strokeDasharray="3 3"
          opacity="0.75"
        />
      </svg>
      <span
        className={`relative z-10 px-2 text-center font-bold leading-tight tracking-tight ${
          tvMode ? 'text-xs sm:text-sm' : 'text-[9px] sm:text-[11px]'
        }`}
        style={{color: accentText}}
      >
        {label}
      </span>
    </div>
  );
}
