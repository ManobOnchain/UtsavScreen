import {useId} from 'react';
import type {ThemeArtStyle} from '../types';
import {RealisticBalloon} from './RealisticBalloon';

interface ThemeArtworkLayerProps {
  artStyle: ThemeArtStyle;
  bg: string;
  surface: string;
  accent: string;
  text: string;
  tvMode?: boolean;
}

export function ThemeArtworkLayer({
  artStyle,
  bg,
  accent,
  text,
}: ThemeArtworkLayerProps) {
  const uid = useId().replace(/:/g, '');

  if (artStyle === 'standard') return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* 1. Vintage Gold & Black Gatsby / Art Deco Gala */}
      {artStyle === 'gatsby_deco' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`gatsby-glow-${uid}`} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.26" />
              <stop offset="100%" stopColor={bg} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`gatsby-gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect width="1200" height="800" fill={`url(#gatsby-glow-${uid})`} className="anim-glow-breathe" />

          {[
            'translate(0,0)',
            'translate(1200,0) scale(-1,1)',
            'translate(0,800) scale(1,-1)',
            'translate(1200,800) scale(-1,-1)',
          ].map((transform, i) => (
            <g key={i} transform={transform} opacity="0.84">
              <path
                d="M0 0 L240 0 M0 0 L215 80 M0 0 L175 150 M0 0 L120 205 M0 0 L55 240 M0 0 L0 250"
                stroke={`url(#gatsby-gold-${uid})`}
                strokeWidth="1.6"
              />
              <path
                d="M36 36 H220 L250 66 V220 L220 250 H36 V36 Z"
                fill="none"
                stroke={`url(#gatsby-gold-${uid})`}
                strokeWidth="1.5"
                opacity="0.65"
              />
              <polygon
                points="28,28 96,28 28,96"
                fill="none"
                stroke={`url(#gatsby-gold-${uid})`}
                strokeWidth="2.2"
              />
              <polygon
                points="44,44 70,44 44,70"
                fill={accent}
                className="anim-twinkle"
                style={{animationDelay: `${i * 0.55}s`}}
              />
            </g>
          ))}

          <rect
            x="24"
            y="24"
            width="1152"
            height="752"
            fill="none"
            stroke={`url(#gatsby-gold-${uid})`}
            strokeWidth="2.5"
          />
          <rect
            x="38"
            y="38"
            width="1124"
            height="724"
            fill="none"
            stroke={`url(#gatsby-gold-${uid})`}
            strokeWidth="1.2"
            opacity="0.78"
          />

          {/* Subtle Marquee Gold Pinlights Along Top & Bottom Borders */}
          {[140, 260, 380, 500, 700, 820, 940, 1060].map((bx, i) => (
            <g key={bx}>
              <circle
                cx={bx}
                cy="24"
                r="4"
                fill="#FEF08A"
                className="anim-twinkle"
                style={{animationDelay: `${(i % 3) * 0.65}s`}}
              />
              <circle
                cx={bx}
                cy="776"
                r="4"
                fill="#FEF08A"
                className="anim-twinkle"
                style={{animationDelay: `${((i + 1) % 3) * 0.65}s`}}
              />
            </g>
          ))}

          {/* Rising Golden Sparkles */}
          {[
            [180, 540, 0],
            [320, 620, 1.2],
            [880, 600, 0.7],
            [1020, 520, 1.9],
          ].map(([sx, sy, d], idx) => (
            <circle
              key={idx}
              cx={sx}
              cy={sy}
              r="3.2"
              fill="#FDE047"
              className="anim-sparkle-rise"
              style={{animationDelay: `${d}s`}}
            />
          ))}

          <polygon
            points="600,14 624,31 600,48 576,31"
            fill={bg}
            stroke={`url(#gatsby-gold-${uid})`}
            strokeWidth="2"
            className="anim-glow-breathe"
          />
          <polygon
            points="600,752 624,769 600,786 576,769"
            fill={bg}
            stroke={`url(#gatsby-gold-${uid})`}
            strokeWidth="2"
            className="anim-glow-breathe"
          />
        </svg>
      )}

      {/* 2. Modern Watercolor Whimsy (Animated Pastel Balloons & Twinkling Stars) */}
      {artStyle === 'watercolor_whimsy' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`wc-blue-${uid}`} cx="18%" cy="18%" r="48%">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#93C5FD" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`wc-pink-${uid}`} cx="85%" cy="22%" r="45%">
              <stop offset="0%" stopColor="#F9A8D4" stopOpacity="0.44" />
              <stop offset="100%" stopColor="#F9A8D4" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`wc-lav-${uid}`} cx="50%" cy="88%" r="55%">
              <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g className="anim-glow-breathe">
            <rect width="1200" height="800" fill={`url(#wc-blue-${uid})`} />
            <rect width="1200" height="800" fill={`url(#wc-pink-${uid})`} />
            <rect width="1200" height="800" fill={`url(#wc-lav-${uid})`} />
          </g>

          {/* Left Realistic Pearl-Pastel Helium Balloons */}
          <RealisticBalloon
            gradId={`wc-b1-${uid}`}
            cx={76}
            cy={148}
            scale={0.96}
            tiltDeg={-7}
            opacity={0.9}
            animClass="anim-balloon-a"
            ribbonLength={135}
            showShadow={false}
            palette={{
              highlight: '#EFF6FF',
              mid: '#93C5FD',
              shadow: '#3B82F6',
              rim: '#60A5FA',
              ribbon: '#64748B',
            }}
          />
          <RealisticBalloon
            gradId={`wc-b2-${uid}`}
            cx={146}
            cy={218}
            scale={0.78}
            tiltDeg={9}
            opacity={0.9}
            animClass="anim-balloon-b"
            animDelay="0.8s"
            ribbonLength={115}
            showShadow={false}
            palette={{
              highlight: '#FFF1F2',
              mid: '#FBCFE8',
              shadow: '#EC4899',
              rim: '#F472B6',
              ribbon: '#64748B',
            }}
          />
          <RealisticBalloon
            gradId={`wc-b3-${uid}`}
            cx={64}
            cy={568}
            scale={0.92}
            tiltDeg={-4}
            opacity={0.88}
            animClass="anim-balloon-c"
            animDelay="1.4s"
            ribbonLength={130}
            showShadow={false}
            palette={{
              highlight: '#F5F3FF',
              mid: '#DDD6FE',
              shadow: '#8B5CF6',
              rim: '#A78BFA',
              ribbon: '#64748B',
            }}
          />

          {/* Right Realistic Pearl-Pastel Helium Balloons */}
          <RealisticBalloon
            gradId={`wc-b4-${uid}`}
            cx={1120}
            cy={152}
            scale={1.0}
            tiltDeg={8}
            opacity={0.9}
            animClass="anim-balloon-b"
            animDelay="0.4s"
            ribbonLength={135}
            showShadow={false}
            palette={{
              highlight: '#FDF2F8',
              mid: '#F9A8D4',
              shadow: '#DB2777',
              rim: '#F472B6',
              ribbon: '#64748B',
            }}
          />
          <RealisticBalloon
            gradId={`wc-b5-${uid}`}
            cx={1050}
            cy={228}
            scale={0.76}
            tiltDeg={-10}
            opacity={0.9}
            animClass="anim-balloon-a"
            animDelay="1.2s"
            ribbonLength={115}
            showShadow={false}
            palette={{
              highlight: '#F0F9FF',
              mid: '#BAE6FD',
              shadow: '#0284C7',
              rim: '#38BDF8',
              ribbon: '#64748B',
            }}
          />
          <RealisticBalloon
            gradId={`wc-b6-${uid}`}
            cx={1128}
            cy={585}
            scale={0.94}
            tiltDeg={6}
            opacity={0.88}
            animClass="anim-balloon-c"
            animDelay="0.6s"
            ribbonLength={130}
            showShadow={false}
            palette={{
              highlight: '#FEFCE8',
              mid: '#FDE68A',
              shadow: '#D97706',
              rim: '#FBBF24',
              ribbon: '#64748B',
            }}
          />

          {/* Twinkling Gold & Pastel Stars */}
          {[
            [240, 82, '#F59E0B', 0],
            [950, 88, '#F59E0B', 0.5],
            [310, 690, '#60A5FA', 1.0],
            [890, 705, '#F472B6', 1.4],
            [175, 420, '#F59E0B', 0.7],
            [1020, 440, '#818CF8', 1.8],
          ].map(([cx, cy, fill, delay], idx) => (
            <path
              key={idx}
              className="anim-twinkle"
              style={{animationDelay: `${delay}s`}}
              d={`M${cx} ${Number(cy) - 10} L${Number(cx) + 3} ${Number(cy) - 3} L${Number(cx) + 10} ${cy} L${Number(cx) + 3} ${Number(cy) + 3} L${cx} ${Number(cy) + 10} L${Number(cx) - 3} ${Number(cy) + 3} L${Number(cx) - 10} ${cy} L${Number(cx) - 3} ${Number(cy) - 3} Z`}
              fill={String(fill)}
            />
          ))}
        </svg>
      )}

      {/* 3. Modern Watercolor Floral (Swaying Botanical Corner Clusters) */}
      {artStyle === 'watercolor_floral' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`wf-wash-${uid}`} cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FCE7F3" stopOpacity="0.45" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill={`url(#wf-wash-${uid})`} />
          {[
            'translate(0,0)',
            'translate(1200,0) scale(-1,1)',
            'translate(0,800) scale(1,-1)',
            'translate(1200,800) scale(-1,-1)',
          ].map((tr, i) => (
            <g key={i} transform={tr} opacity="0.9">
              <g className="anim-leaf-sway" style={{animationDelay: `${i * 0.7}s`}}>
                <ellipse cx="148" cy="48" rx="46" ry="18" transform="rotate(-18 148 48)" fill="#86EFAC" opacity="0.52" />
                <ellipse cx="48" cy="148" rx="18" ry="46" transform="rotate(18 48 148)" fill="#6EE7B7" opacity="0.48" />
                <ellipse cx="115" cy="115" rx="52" ry="20" transform="rotate(-45 115 115)" fill="#A7F3D0" opacity="0.52" />
                <circle cx="54" cy="54" r="44" fill="#F9A8D4" opacity="0.68" />
                <circle cx="72" cy="44" r="32" fill="#F472B6" opacity="0.48" />
                <circle cx="44" cy="72" r="32" fill="#DDD6FE" opacity="0.58" />
                <circle cx="56" cy="56" r="14" fill="#FDE68A" opacity="0.85" />
                <circle cx="140" cy="42" r="24" fill="#C4B5FD" opacity="0.62" />
                <circle cx="42" cy="140" r="24" fill="#93C5FD" opacity="0.58" />
                <circle cx="106" cy="96" r="18" fill="#FBCFE8" opacity="0.72" />
              </g>
            </g>
          ))}
        </svg>
      )}

      {/* 4. Tropical Emerald Botanical (Gentle Breeze Sway & Fireflies) */}
      {artStyle === 'tropical_emerald' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`te-spot-${uid}`} cx="50%" cy="48%" r="58%">
              <stop offset="0%" stopColor="#166873" stopOpacity="0.72" />
              <stop offset="100%" stopColor={bg} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill={`url(#te-spot-${uid})`} className="anim-glow-breathe" />
          {[
            'translate(0,0)',
            'translate(1200,0) scale(-1,1)',
            'translate(0,800) scale(1,-1)',
            'translate(1200,800) scale(-1,-1)',
          ].map((tr, i) => (
            <g key={i} transform={tr}>
              <g className="anim-leaf-sway" style={{animationDelay: `${i * 0.8}s`}}>
                <path d="M-10 -10 C95 10, 175 65, 225 145 C140 130, 65 95, -10 45 Z" fill="#134E4A" opacity="0.88" />
                <path d="M-10 35 C85 65, 145 125, 165 215 C95 180, 35 125, -10 85 Z" fill="#115E59" opacity="0.8" />
                <path d="M40 -10 C125 5, 210 35, 275 85 C200 85, 120 65, 40 20 Z" fill="#0F766E" opacity="0.75" />
                <g transform="translate(68,68)">
                  <ellipse cx="0" cy="-22" rx="11" ry="22" fill="#FEF3C7" opacity="0.92" />
                  <ellipse cx="21" cy="-6" rx="11" ry="22" transform="rotate(72 21 -6)" fill="#FDE68A" opacity="0.88" />
                  <ellipse cx="13" cy="18" rx="11" ry="22" transform="rotate(144 13 18)" fill="#FEF3C7" opacity="0.92" />
                  <ellipse cx="-13" cy="18" rx="11" ry="22" transform="rotate(-144 -13 18)" fill="#FDE68A" opacity="0.88" />
                  <ellipse cx="-21" cy="-6" rx="11" ry="22" transform="rotate(-72 -21 -6)" fill="#FEF3C7" opacity="0.92" />
                  <circle cx="0" cy="0" r="8" fill={accent} />
                </g>
              </g>
            </g>
          ))}
          {[
            [260, 120, 0],
            [940, 115, 0.7],
            [210, 670, 1.3],
            [990, 680, 0.4],
            [350, 90, 1.7],
            [850, 710, 1.0],
          ].map(([x, y, d], idx) => (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r="3.5"
              fill={accent}
              className="anim-twinkle"
              style={{animationDelay: `${d}s`}}
            />
          ))}
        </svg>
      )}

      {/* 5. Tropical Palm Leaf (Swaying Fronds & Hibiscus) */}
      {artStyle === 'tropical_palm' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          {[
            'translate(0,0)',
            'translate(1200,0) scale(-1,1)',
            'translate(0,800) scale(1,-1)',
            'translate(1200,800) scale(-1,-1)',
          ].map((tr, i) => (
            <g key={i} transform={tr}>
              <g className="anim-leaf-sway" style={{animationDelay: `${i * 0.65}s`}}>
                <path d="M-10 -10 C110 8, 210 52, 265 130 C165 120, 75 82, -10 38 Z" fill="#15803D" opacity="0.72" />
                <path d="M-10 40 C90 70, 155 135, 175 230 C105 185, 42 130, -10 88 Z" fill="#16A34A" opacity="0.62" />
                <path d="M70 -10 C150 2, 235 28, 315 72 C225 75, 145 55, 70 12 Z" fill="#22C55E" opacity="0.52" />
                <g transform="translate(64,66)">
                  <circle cx="0" cy="-16" r="15" fill="#F43F5E" opacity="0.88" />
                  <circle cx="15" cy="-5" r="15" fill="#FB7185" opacity="0.88" />
                  <circle cx="10" cy="13" r="15" fill="#F43F5E" opacity="0.88" />
                  <circle cx="-10" cy="13" r="15" fill="#FB7185" opacity="0.88" />
                  <circle cx="-15" cy="-5" r="15" fill="#F43F5E" opacity="0.88" />
                  <circle cx="0" cy="0" r="7" fill="#FACC15" />
                </g>
              </g>
            </g>
          ))}
        </svg>
      )}

      {/* 6. Sophisticated Chalkboard Style */}
      {artStyle === 'chalkboard_sketch' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`chalk-dust-${uid}`} cx="50%" cy="50%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.09" />
              <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill={`url(#chalk-dust-${uid})`} className="anim-glow-breathe" />
          <rect
            x="24"
            y="24"
            width="1152"
            height="752"
            rx="16"
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="2.2"
            strokeDasharray="14 8 4 8"
            opacity="0.55"
          />
          <rect
            x="38"
            y="38"
            width="1124"
            height="724"
            rx="10"
            fill="none"
            stroke={accent}
            strokeWidth="1.4"
            strokeDasharray="8 10"
            opacity="0.5"
          />
          <g stroke="#93C5FD" strokeWidth="2" fill="none" opacity="0.65" strokeLinecap="round" className="anim-balloon-a">
            <rect x="64" y="660" width="54" height="48" rx="3" />
            <path d="M91 660 V708 M64 684 H118 M75 660 C72 645 90 648 91 660 C92 648 110 645 107 660" />
          </g>
          <g stroke={accent} strokeWidth="2" fill="none" opacity="0.7" strokeLinecap="round" className="anim-balloon-b">
            <rect x="1080" y="660" width="56" height="48" rx="3" />
            <path d="M1108 660 V708 M1080 684 H1136 M1094 660 C1090 644 1107 648 1108 660 C1109 648 1126 644 1122 660" />
          </g>
          <path
            className="anim-twinkle"
            stroke={accent}
            strokeWidth="2"
            fill="none"
            d="M92 92 L97 104 L110 106 L100 114 L103 127 L92 120 L81 127 L84 114 L74 106 L87 104 Z"
          />
          <path
            className="anim-twinkle"
            style={{animationDelay: '1.1s'}}
            stroke={accent}
            strokeWidth="2"
            fill="none"
            d="M1108 92 L1113 104 L1126 106 L1116 114 L1119 127 L1108 120 L1097 127 L1100 114 L1090 106 L1103 104 Z"
          />
        </svg>
      )}

      {/* 7. Neon Night Out (Pulsing Neon Tubes & Swaying Neon Palms) */}
      {artStyle === 'neon_night' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <pattern id={`brick-${uid}`} width="64" height="32" patternUnits="userSpaceOnUse">
              <rect width="64" height="32" fill="none" stroke="#1E1B3A" strokeWidth="1.5" />
              <line x1="32" y1="0" x2="32" y2="16" stroke="#1E1B3A" strokeWidth="1.5" />
              <line x1="0" y1="16" x2="64" y2="16" stroke="#1E1B3A" strokeWidth="1.5" />
              <line x1="16" y1="16" x2="16" y2="32" stroke="#1E1B3A" strokeWidth="1.5" />
              <line x1="48" y1="16" x2="48" y2="32" stroke="#1E1B3A" strokeWidth="1.5" />
            </pattern>
            <filter id={`neon-glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width="1200" height="800" fill={`url(#brick-${uid})`} opacity="0.65" />

          <rect
            x="22"
            y="22"
            width="1156"
            height="756"
            rx="18"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="3.5"
            filter={`url(#neon-glow-${uid})`}
            className="anim-neon-pulse"
          />
          <rect
            x="36"
            y="36"
            width="1128"
            height="728"
            rx="12"
            fill="none"
            stroke="#F43F9E"
            strokeWidth="2.5"
            filter={`url(#neon-glow-${uid})`}
            className="anim-neon-pulse"
            style={{animationDelay: '1.2s'}}
          />

          <g stroke="#22D3EE" strokeWidth="2.4" fill="none" filter={`url(#neon-glow-${uid})`} className="anim-leaf-sway">
            <path d="M90 740 Q 98 640 120 560" />
            <path d="M120 560 Q 75 545 48 565 M120 560 Q 82 520 58 518 M120 560 Q 130 510 158 515 M120 560 Q 165 545 186 575" />
          </g>
          <g stroke="#22D3EE" strokeWidth="2.4" fill="none" filter={`url(#neon-glow-${uid})`} className="anim-leaf-sway" style={{animationDelay: '1s'}}>
            <path d="M1110 740 Q 1102 640 1080 560" />
            <path d="M1080 560 Q 1125 545 1152 565 M1080 560 Q 1118 520 1142 518 M1080 560 Q 1070 510 1042 515 M1080 560 Q 1035 545 1014 575" />
          </g>

          {/* Neon Stars & Floating Synth Sparkles */}
          {[
            [112, 108, '#F43F9E', 0],
            [1088, 114, '#22D3EE', 0.8],
            [180, 290, '#22D3EE', 1.4],
            [1020, 300, '#F43F9E', 0.4],
          ].map(([nx, ny, stroke, d], idx) => (
            <path
              key={idx}
              d={`M${nx} ${Number(ny) - 12} L${Number(nx) + 4} ${Number(ny) - 4} L${Number(nx) + 12} ${ny} L${Number(nx) + 4} ${Number(ny) + 4} L${nx} ${Number(ny) + 12} L${Number(nx) - 4} ${Number(ny) + 4} L${Number(nx) - 12} ${ny} L${Number(nx) - 4} ${Number(ny) - 4} Z`}
              fill="none"
              stroke={String(stroke)}
              strokeWidth="2"
              filter={`url(#neon-glow-${uid})`}
              className="anim-twinkle"
              style={{animationDelay: `${d}s`}}
            />
          ))}
        </svg>
      )}

      {/* 8. Bold Metallic Balloon (Dynamic Floating 3D Metallic Gold/Silver/Cobalt Realistic Balloons) */}
      {artStyle === 'metallic_balloon' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          {/* Left Dynamic Floating Metallic Helium Cluster */}
          <RealisticBalloon
            gradId={`mb-b1-${uid}`}
            cx={56}
            cy={315}
            scale={0.92}
            tiltDeg={-9}
            opacity={0.96}
            animClass="anim-balloon-c"
            animDelay="1.3s"
            ribbonLength={135}
            palette={{
              highlight: '#DBEAFE',
              mid: '#3B82F6',
              shadow: '#1E3A8A',
              rim: '#172554',
              ribbon: '#93C5FD',
            }}
          />
          <RealisticBalloon
            gradId={`mb-b2-${uid}`}
            cx={120}
            cy={255}
            scale={1.0}
            tiltDeg={10}
            opacity={0.98}
            animClass="anim-balloon-b"
            animDelay="0.7s"
            ribbonLength={145}
            palette={{
              highlight: '#FFFFFF',
              mid: '#CBD5E1',
              shadow: '#475569',
              rim: '#334155',
              ribbon: '#E2E8F0',
            }}
          />
          <RealisticBalloon
            gradId={`mb-b3-${uid}`}
            cx={64}
            cy={180}
            scale={1.16}
            tiltDeg={-6}
            opacity={1}
            animClass="anim-balloon-a"
            ribbonLength={150}
            palette={{
              highlight: '#FEF9C3',
              mid: '#F59E0B',
              shadow: '#92400E',
              rim: '#78350F',
              ribbon: '#FDE047',
            }}
          />
          <RealisticBalloon
            gradId={`mb-b4-${uid}`}
            cx={76}
            cy={612}
            scale={1.05}
            tiltDeg={5}
            opacity={0.96}
            animClass="anim-balloon-a"
            animDelay="1.8s"
            ribbonLength={125}
            palette={{
              highlight: '#FEF9C3',
              mid: '#F59E0B',
              shadow: '#92400E',
              rim: '#78350F',
              ribbon: '#FDE047',
            }}
          />

          {/* Right Dynamic Floating Metallic Helium Cluster */}
          <RealisticBalloon
            gradId={`mb-b5-${uid}`}
            cx={1142}
            cy={332}
            scale={0.92}
            tiltDeg={9}
            opacity={0.96}
            animClass="anim-balloon-c"
            animDelay="1.6s"
            ribbonLength={135}
            palette={{
              highlight: '#FEF9C3',
              mid: '#F59E0B',
              shadow: '#92400E',
              rim: '#78350F',
              ribbon: '#FDE047',
            }}
          />
          <RealisticBalloon
            gradId={`mb-b6-${uid}`}
            cx={1080}
            cy={260}
            scale={1.0}
            tiltDeg={-10}
            opacity={0.98}
            animClass="anim-balloon-a"
            animDelay="1.0s"
            ribbonLength={145}
            palette={{
              highlight: '#DBEAFE',
              mid: '#3B82F6',
              shadow: '#1E3A8A',
              rim: '#172554',
              ribbon: '#93C5FD',
            }}
          />
          <RealisticBalloon
            gradId={`mb-b7-${uid}`}
            cx={1136}
            cy={184}
            scale={1.16}
            tiltDeg={6}
            opacity={1}
            animClass="anim-balloon-b"
            animDelay="0.3s"
            ribbonLength={150}
            palette={{
              highlight: '#FFFFFF',
              mid: '#CBD5E1',
              shadow: '#475569',
              rim: '#334155',
              ribbon: '#E2E8F0',
            }}
          />
          <RealisticBalloon
            gradId={`mb-b8-${uid}`}
            cx={1122}
            cy={615}
            scale={1.05}
            tiltDeg={-5}
            opacity={0.96}
            animClass="anim-balloon-b"
            animDelay="2.1s"
            ribbonLength={125}
            palette={{
              highlight: '#DBEAFE',
              mid: '#3B82F6',
              shadow: '#1E3A8A',
              rim: '#172554',
              ribbon: '#93C5FD',
            }}
          />

          {/* Rising Metallic Sparkles */}
          {[
            [185, 510, '#FBBF24', 0],
            [250, 145, '#E2E8F0', 0.9],
            [950, 145, '#FBBF24', 0.4],
            [1015, 525, '#93C5FD', 1.3],
          ].map(([sx, sy, c, d], idx) => (
            <circle
              key={idx}
              cx={sx}
              cy={sy}
              r="3.6"
              fill={String(c)}
              className="anim-sparkle-rise"
              style={{animationDelay: `${d}s`}}
            />
          ))}
        </svg>
      )}

      {/* 9. Playful Confetti & Sprinkles (Drifting Confetti) */}
      {artStyle === 'confetti_sprinkles' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`conf-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#F0F9FF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          <rect width="1200" height="800" fill={`url(#conf-sky-${uid})`} />
          {[
            [65, 58, '#EC4899', 25, 0],
            [135, 36, '#F59E0B', -20, 0.4],
            [215, 72, '#10B981', 42, 0.8],
            [295, 42, '#3B82F6', -35, 1.2],
            [895, 48, '#F59E0B', 18, 0.2],
            [975, 68, '#EC4899', -30, 0.7],
            [1065, 38, '#8B5CF6', 40, 1.1],
            [1135, 74, '#10B981', -15, 1.5],
            [78, 690, '#3B82F6', 32, 0.5],
            [155, 735, '#EC4899', -22, 1.0],
            [1045, 725, '#F59E0B', 28, 0.3],
            [1128, 680, '#8B5CF6', -40, 0.9],
          ].map(([x, y, c, rot, delay], i) => (
            <g
              key={i}
              className={i % 2 === 0 ? 'anim-confetti-a' : 'anim-confetti-b'}
              style={{animationDelay: `${delay}s`}}
            >
              <rect
                x={Number(x)}
                y={Number(y)}
                width="16"
                height="7"
                rx="3.5"
                fill={String(c)}
                transform={`rotate(${rot} ${x} ${y})`}
                opacity="0.88"
              />
            </g>
          ))}
          {[
            [105, 110, '#F59E0B', 0.2],
            [185, 128, '#EC4899', 0.8],
            [265, 96, '#8B5CF6', 1.4],
            [935, 108, '#10B981', 0.5],
            [1020, 125, '#3B82F6', 1.1],
            [1110, 116, '#F43F5E', 1.7],
            [92, 625, '#F59E0B', 0.6],
            [1112, 635, '#EC4899', 1.3],
          ].map(([cx, cy, c, d], i) => (
            <circle
              key={i}
              cx={Number(cx)}
              cy={Number(cy)}
              r="5.5"
              fill={String(c)}
              className="anim-twinkle"
              style={{animationDelay: `${d}s`}}
            />
          ))}
        </svg>
      )}

      {/* 10. Elegant Marble & Rose Gold */}
      {artStyle === 'marble_rosegold' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`rg-vein-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E5B2A8" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#B76E79" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#D6D3D1" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <g className="anim-glow-breathe">
            <path
              d="M-40 180 Q 180 120 340 240 T 680 140 T 1240 280"
              fill="none"
              stroke={`url(#rg-vein-${uid})`}
              strokeWidth="5"
            />
            <path
              d="M-40 620 Q 220 700 460 560 T 920 690 T 1240 540"
              fill="none"
              stroke={`url(#rg-vein-${uid})`}
              strokeWidth="4.5"
            />
            <path
              d="M120 -20 Q 260 220 140 480 T 280 820"
              fill="none"
              stroke="#D6D3D1"
              strokeWidth="3"
              opacity="0.45"
            />
            <path
              d="M1040 -20 Q 920 260 1080 510 T 940 820"
              fill="none"
              stroke="#E2B4AC"
              strokeWidth="3"
              opacity="0.5"
            />
          </g>
        </svg>
      )}

      {/* 11. Rustic Wood & Burlap */}
      {artStyle === 'rustic_burlap' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <pattern id={`burlap-${uid}`} width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M0 5 H10 M5 0 V10" stroke="#9C7A54" strokeWidth="1.2" opacity="0.45" />
            </pattern>
          </defs>
          {[133, 266, 400, 533, 666].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="1200"
              y2={y}
              stroke="#B09373"
              strokeWidth="1.5"
              opacity="0.32"
            />
          ))}
          <polygon points="0,0 240,0 0,210" fill="#C4A484" opacity="0.55" />
          <polygon points="0,0 240,0 0,210" fill={`url(#burlap-${uid})`} />
          <polygon points="1200,0 960,0 1200,210" fill="#C4A484" opacity="0.55" />
          <polygon points="1200,0 960,0 1200,210" fill={`url(#burlap-${uid})`} />
          <polygon points="0,800 240,800 0,590" fill="#C4A484" opacity="0.55" />
          <polygon points="0,800 240,800 0,590" fill={`url(#burlap-${uid})`} />
          <polygon points="1200,800 960,800 1200,590" fill="#C4A484" opacity="0.55" />
          <polygon points="1200,800 960,800 1200,590" fill={`url(#burlap-${uid})`} />
        </svg>
      )}

      {/* 12. Comic Book Pop Art (Rotating Sunburst Rays + Popping Stars) */}
      {artStyle === 'comic_pop' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <pattern id={`halftone-${uid}`} width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="9" cy="9" r="3" fill="#EA580C" opacity="0.22" />
            </pattern>
          </defs>
          <g fill="#F59E0B" opacity="0.48" className="anim-spin-slow">
            <polygon points="600,400 -200,-200 160,-200" />
            <polygon points="600,400 320,-200 540,-200" />
            <polygon points="600,400 720,-200 940,-200" />
            <polygon points="600,400 1100,-200 1400,-200" />
            <polygon points="600,400 1400,120 1400,320" />
            <polygon points="600,400 1400,480 1400,680" />
            <polygon points="600,400 1100,1000 1400,1000" />
            <polygon points="600,400 720,1000 940,1000" />
            <polygon points="600,400 320,1000 540,1000" />
            <polygon points="600,400 -200,1000 160,1000" />
            <polygon points="600,400 -200,480 -200,680" />
            <polygon points="600,400 -200,120 -200,320" />
          </g>
          <rect width="1200" height="800" fill={`url(#halftone-${uid})`} />

          <polygon
            points="600,72 670,150 795,95 825,195 965,175 940,285 1070,350 960,440 1045,560 905,585 920,695 775,655 680,745 595,665 480,745 435,645 290,685 305,575 160,545 245,435 135,345 265,280 240,170 380,190 415,92 535,148"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="6"
            strokeLinejoin="round"
            opacity="0.95"
            className="anim-glow-breathe"
          />
          <polygon
            points="95,95 106,118 132,122 113,140 118,165 95,153 72,165 77,140 58,122 84,118"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3.5"
            className="anim-twinkle"
          />
          <polygon
            points="1105,105 1114,124 1136,127 1120,142 1124,164 1105,153 1086,164 1090,142 1074,127 1096,124"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3.5"
            className="anim-twinkle"
            style={{animationDelay: '0.8s'}}
          />
        </svg>
      )}

      {/* 13. Minimalist Scandi (Animated Line-Art Balloons & Gifts) */}
      {artStyle === 'minimalist_scandi' && (
        <svg
          className="h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          fill="none"
          stroke={text}
          strokeWidth="1.6"
          opacity="0.34"
        >
          <g className="anim-balloon-a">
            <ellipse cx="95" cy="175" rx="34" ry="44" />
            <path d="M95 219 Q 88 285 110 345" />
          </g>
          <g className="anim-balloon-b" style={{animationDelay: '0.7s'}}>
            <ellipse cx="145" cy="225" rx="28" ry="36" />
            <path d="M145 261 Q 140 315 128 360" />
          </g>
          <g className="anim-balloon-b" style={{animationDelay: '0.3s'}}>
            <ellipse cx="1105" cy="175" rx="34" ry="44" />
            <path d="M1105 219 Q 1112 285 1090 345" />
          </g>
          <g className="anim-balloon-a" style={{animationDelay: '1.1s'}}>
            <ellipse cx="1055" cy="225" rx="28" ry="36" />
            <path d="M1055 261 Q 1060 315 1072 360" />
          </g>
          <rect x="64" y="675" width="52" height="44" rx="2" />
          <path d="M90 675 V719 M64 697 H116 M80 675 C78 662 90 665 90 675 C90 665 102 662 100 675" />
          <rect x="1084" y="675" width="52" height="44" rx="2" />
          <path d="M1110 675 V719 M1084 697 H1136 M1100 675 C1098 662 1110 665 1110 675 C1110 665 1122 662 1120 675" />
        </svg>
      )}

      {/* 14. Cork Pinboard & Bulletin Board (Wood Frame + Fairy Lights + Pinned Sticky Accents) */}
      {artStyle === 'cork_pinboard' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <pattern id={`cork-${uid}`} width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="5" cy="7" r="1.4" fill="#8C6239" opacity="0.3" />
              <circle cx="19" cy="14" r="1.8" fill="#A47549" opacity="0.26" />
              <circle cx="27" cy="6" r="1.1" fill="#6F4E2E" opacity="0.26" />
              <circle cx="11" cy="25" r="1.5" fill="#7D5631" opacity="0.25" />
              <circle cx="25" cy="26" r="1.3" fill="#B28458" opacity="0.28" />
            </pattern>
            <radialGradient id={`cork-glow-${uid}`} cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#78350F" stopOpacity="0.28" />
            </radialGradient>
            <linearGradient id={`wood-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6D4423" />
              <stop offset="50%" stopColor="#4A2B13" />
              <stop offset="100%" stopColor="#5E391B" />
            </linearGradient>
          </defs>
          <rect width="1200" height="800" fill={`url(#cork-${uid})`} />
          <rect width="1200" height="800" fill={`url(#cork-glow-${uid})`} />

          {/* Background Pinned Pastel Sticky-Note Accents */}
          <g transform="translate(55, 595) rotate(-6)" opacity="0.88" className="anim-pin-sway">
            <rect x="0" y="0" width="96" height="86" rx="4" fill="#FEF08A" stroke="#EAB308" strokeWidth="1.5" />
            <line x1="16" y1="28" x2="76" y2="28" stroke="#CA8A04" strokeWidth="2" opacity="0.5" />
            <line x1="16" y1="44" x2="66" y2="44" stroke="#CA8A04" strokeWidth="2" opacity="0.5" />
            <circle cx="48" cy="10" r="6.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
          <g
            transform="translate(1045, 585) rotate(5)"
            opacity="0.88"
            className="anim-pin-sway"
            style={{animationDelay: '1.1s'}}
          >
            <rect x="0" y="0" width="96" height="86" rx="4" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="16" y1="28" x2="76" y2="28" stroke="#0284C7" strokeWidth="2" opacity="0.45" />
            <line x1="16" y1="44" x2="64" y2="44" stroke="#0284C7" strokeWidth="2" opacity="0.45" />
            <circle cx="48" cy="10" r="6.5" fill="#0D9488" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* Draped Warm Fairy Lights Along Top Wood Edge */}
          <path d="M22 26 Q 310 74 600 28 T 1178 26" fill="none" stroke="#4A2B13" strokeWidth="2" opacity="0.65" />
          {[110, 230, 360, 490, 710, 840, 970, 1090].map((lx, i) => (
            <g key={lx} className="anim-twinkle" style={{animationDelay: `${(i % 4) * 0.4}s`}}>
              <circle cx={lx} cy={i % 2 === 0 ? 44 : 36} r="12" fill="#FEF08A" opacity="0.35" />
              <circle cx={lx} cy={i % 2 === 0 ? 44 : 36} r="4.5" fill="#FEF9C3" />
            </g>
          ))}

          {/* Wooden Bulletin Frame */}
          <rect
            x="8"
            y="8"
            width="1184"
            height="784"
            fill="none"
            stroke={`url(#wood-${uid})`}
            strokeWidth="22"
          />
          <rect
            x="20"
            y="20"
            width="1160"
            height="760"
            fill="none"
            stroke="#2E190A"
            strokeWidth="2.5"
            opacity="0.55"
          />
          {/* Corner Decorative Pushpins */}
          {[
            [42, 42, '#DC2626'],
            [1158, 42, '#0D9488'],
            [42, 758, '#D97706'],
            [1158, 758, '#DC2626'],
          ].map(([px, py, color], i) => (
            <g key={i}>
              <circle cx={Number(px) + 2} cy={Number(py) + 3} r="9" fill="rgba(0,0,0,0.28)" />
              <circle cx={px} cy={py} r="8.5" fill={String(color)} stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx={Number(px) - 2} cy={Number(py) - 2} r="2.5" fill="#FFFFFF" opacity="0.65" />
            </g>
          ))}
        </svg>
      )}

      {/* 15. Dark Slate & Fairy-Light Pinboard */}
      {artStyle === 'slate_pinboard' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`slate-fl-${uid}`} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
              <stop offset="100%" stopColor="#090D16" stopOpacity="0.55" />
            </radialGradient>
            <pattern id={`slate-grid-${uid}`} width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill={`url(#slate-grid-${uid})`} />
          <rect width="1200" height="800" fill={`url(#slate-fl-${uid})`} className="anim-glow-breathe" />

          {/* Draped Golden Fairy-Light Strand */}
          <path d="M24 24 Q 320 82 600 30 T 1176 24" fill="none" stroke="#FDE68A" strokeWidth="1.8" opacity="0.5" />
          {[95, 215, 345, 480, 720, 855, 985, 1105].map((lx, i) => (
            <g key={lx} className="anim-twinkle" style={{animationDelay: `${(i % 4) * 0.45}s`}}>
              <circle cx={lx} cy={i % 2 === 0 ? 48 : 38} r="15" fill="#FDE047" opacity="0.28" />
              <circle cx={lx} cy={i % 2 === 0 ? 48 : 38} r="4.5" fill="#FEF9C3" />
            </g>
          ))}

          {/* Dark Walnut Outer Bezel */}
          <rect x="8" y="8" width="1184" height="784" fill="none" stroke="#292524" strokeWidth="20" />
          <rect x="20" y="20" width="1160" height="760" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.45" />
        </svg>
      )}

      {/* 16. Birthday Pastel Rose Pinboard (Birthday Memory Board — distinct from office corkboard) */}
      {artStyle === 'birthday_pastel_pinboard' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <pattern id={`bday-linen-${uid}`} width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="6" cy="6" r="1.4" fill="#F472B6" opacity="0.22" />
              <circle cx="20" cy="18" r="1.5" fill="#FBBF24" opacity="0.24" />
            </pattern>
            <radialGradient id={`bday-pin-glow-${uid}`} cx="50%" cy="42%" r="64%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#FCE7F3" stopOpacity="0.2" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill={`url(#bday-linen-${uid})`} />
          <rect width="1200" height="800" fill={`url(#bday-pin-glow-${uid})`} />

          {/* Champagne Gold Wooden Frame */}
          <rect x="8" y="8" width="1184" height="784" fill="none" stroke="#D97706" strokeWidth="18" opacity="0.72" />
          <rect x="20" y="20" width="1160" height="760" fill="none" stroke="#FFFBEB" strokeWidth="2" opacity="0.85" />

          {/* Pastel Celebration Mini-Notes & Twinkling Stars */}
          <g transform="translate(52, 592) rotate(-7)" className="anim-pin-sway" opacity="0.92">
            <rect x="0" y="0" width="92" height="82" rx="6" fill="#FCE7F3" stroke="#F472B6" strokeWidth="1.8" />
            <path d="M46 28 L49 36 L57 37 L51 42 L53 50 L46 46 L39 50 L41 42 L35 37 L43 36 Z" fill="#EC4899" opacity="0.65" />
            <circle cx="46" cy="10" r="6" fill={accent} stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
          <g transform="translate(1052, 588) rotate(6)" className="anim-pin-sway" style={{animationDelay: '1s'}} opacity="0.92">
            <rect x="0" y="0" width="92" height="82" rx="6" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.8" />
            <circle cx="46" cy="40" r="14" fill="none" stroke="#D97706" strokeWidth="2" opacity="0.55" />
            <circle cx="46" cy="10" r="6" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {[
            [42, 42, '#EC4899'],
            [1158, 42, '#F59E0B'],
            [42, 758, '#8B5CF6'],
            [1158, 758, '#EC4899'],
          ].map(([px, py, col], i) => (
            <circle key={i} cx={px} cy={py} r="8" fill={String(col)} stroke="#FFFFFF" strokeWidth="2" />
          ))}
        </svg>
      )}

      {/* 17. Authentic Restaurant Kitchen Chalkboard (Fork, Knife, Chef Cloche & Chalk Steam — No Birthday Gifts) */}
      {artStyle === 'kitchen_chalkboard' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`k-chalk-${uid}`} cx="50%" cy="48%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.08" />
              <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.34" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill={`url(#k-chalk-${uid})`} />

          {/* Rustic Slate & Chalk Menu Frame */}
          <rect x="10" y="10" width="1180" height="780" fill="none" stroke="#3F2E21" strokeWidth="16" />
          <rect
            x="28"
            y="28"
            width="1144"
            height="744"
            rx="12"
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="2"
            strokeDasharray="14 8 4 8"
            opacity="0.52"
          />
          <rect
            x="40"
            y="40"
            width="1120"
            height="720"
            rx="8"
            fill="none"
            stroke={accent}
            strokeWidth="1.2"
            opacity="0.45"
          />

          {/* Chalk-Drawn Fork & Spoon Left Corner Emblem */}
          <g stroke="#E5E7EB" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.55" transform="translate(64, 650)">
            <path d="M12 6 V28 M20 6 V28 M28 6 V28 M12 28 C12 38, 28 38, 28 28 M20 35 V78" />
            <ellipse cx="54" cy="20" rx="10" ry="15" />
            <path d="M54 35 V78" />
          </g>

          {/* Chalk-Drawn Serving Cloche Dome + Rising Steam Wisps Right Corner */}
          <g stroke={accent} strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.62" transform="translate(1045, 655)">
            <path d="M8 58 H88" />
            <path d="M14 54 C14 26, 82 26, 82 54 Z" />
            <circle cx="48" cy="24" r="4" />
            <path d="M36 14 Q30 4 38 -6" className="anim-steam-rise" />
            <path d="M56 14 Q62 4 54 -6" className="anim-steam-rise" style={{animationDelay: '1.2s'}} />
          </g>
        </svg>
      )}

      {/* 18. Roasted Espresso & Cafe Pinboard */}
      {artStyle === 'cafe_pinboard' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`cafe-glow-${uid}`} cx="50%" cy="40%" r="65%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
              <stop offset="100%" stopColor="#120A06" stopOpacity="0.65" />
            </radialGradient>
            <pattern id={`cafe-grid-${uid}`} width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M 44 0 L 0 0 0 44" fill="none" stroke="rgba(253,230,138,0.05)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill={`url(#cafe-grid-${uid})`} />
          <rect width="1200" height="800" fill={`url(#cafe-glow-${uid})`} />

          {/* Espresso Cup Ring Impressions */}
          <circle cx="130" cy="675" r="56" fill="none" stroke={accent} strokeWidth="3" opacity="0.16" />
          <circle cx="138" cy="680" r="52" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.12" />
          <circle cx="1070" cy="145" r="64" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.14" />

          {/* Warm Cafe Fairy-Light Strand */}
          <path d="M24 24 Q 320 76 600 28 T 1176 24" fill="none" stroke="#FDE68A" strokeWidth="1.8" opacity="0.48" />
          {[100, 225, 355, 490, 710, 845, 975, 1100].map((lx, i) => (
            <g key={lx} className="anim-twinkle" style={{animationDelay: `${(i % 4) * 0.45}s`}}>
              <circle cx={lx} cy={i % 2 === 0 ? 45 : 36} r="14" fill="#FDE047" opacity="0.28" />
              <circle cx={lx} cy={i % 2 === 0 ? 45 : 36} r="4.2" fill="#FEF9C3" />
            </g>
          ))}

          <rect x="8" y="8" width="1184" height="784" fill="none" stroke="#3E2312" strokeWidth="20" />
          <rect x="20" y="20" width="1160" height="760" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.42" />
        </svg>
      )}

      {/* 19. Retail Shop Promo Burst & Storefront Awning Frame */}
      {artStyle === 'shop_promo_burst' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <pattern id={`shop-dots-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="12" cy="12" r="2" fill={accent} opacity="0.14" />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill={`url(#shop-dots-${uid})`} />

          {/* Crisp Diagonal Storefront Promo Ribbons */}
          <polygon points="0,0 380,0 180,150 0,150" fill={accent} opacity="0.14" />
          <polygon points="1200,800 820,800 1020,650 1200,650" fill={accent} opacity="0.16" />

          {/* Crisp Retail Display Double Frame */}
          <rect x="18" y="18" width="1164" height="764" rx="14" fill="none" stroke={accent} strokeWidth="2.2" opacity="0.45" />
          <rect x="30" y="30" width="1140" height="740" rx="10" fill="none" stroke={accent} strokeWidth="1" opacity="0.28" />
        </svg>
      )}

      {/* 20. Charcoal Bistro & Grill Frame */}
      {artStyle === 'bistro_grill' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`grill-ember-${uid}`} cx="25%" cy="35%" r="65%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
              <stop offset="100%" stopColor={bg} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill={`url(#grill-ember-${uid})`} className="anim-glow-breathe" />
          <rect x="18" y="18" width="1164" height="764" rx="12" fill="none" stroke={accent} strokeWidth="2.4" opacity="0.55" />
          <rect x="30" y="30" width="1140" height="740" rx="8" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="6 6" opacity="0.4" />
        </svg>
      )}

      {/* 21. 2026 Aero Gloss Sky Wave & Celebration Balloons */}
      {artStyle === 'aero_gloss_wave' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`aero-sky-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.26" />
              <stop offset="52%" stopColor={accent} stopOpacity="0.16" />
              <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.26" />
            </linearGradient>
            <linearGradient id={`aero-ribbon-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
              <stop offset="50%" stopColor={accent} stopOpacity="0.32" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <rect width="1200" height="800" fill={`url(#aero-sky-${uid})`} />

          {/* Flowing Translucent Aero Glass Ribbons */}
          <path
            d="M-40 540 C 260 400, 560 660, 900 470 C 1060 385, 1180 420, 1240 360 L 1240 820 L -40 820 Z"
            fill={`url(#aero-ribbon-${uid})`}
            opacity="0.42"
          />
          <path
            d="M-40 160 C 220 40, 560 220, 920 90 C 1080 35, 1180 80, 1240 40"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            opacity="0.6"
          />

          {/* Soft Glass Specular Rings */}
          <circle cx="170" cy="145" r="88" fill="#FFFFFF" opacity="0.28" className="anim-bokeh-drift" />
          <circle cx="1040" cy="640" r="110" fill={accent} opacity="0.16" className="anim-bokeh-drift" style={{animationDelay: '1.2s'}} />

          {/* Realistic Celebration Helium Balloons */}
          <RealisticBalloon
            gradId={`${uid}-aero1`}
            cx={102}
            cy={138}
            scale={1.04}
            tiltDeg={-6}
            palette={{
              highlight: '#E0F2FE',
              mid: '#0EA5E9',
              shadow: '#0369A1',
              rim: '#075985',
              ribbon: '#7DD3FC',
            }}
            animClass="anim-balloon-a"
            ribbonLength={125}
          />
          <RealisticBalloon
            gradId={`${uid}-aero2`}
            cx={182}
            cy={186}
            scale={0.86}
            tiltDeg={7}
            palette={{
              highlight: '#FCE7F3',
              mid: '#EC4899',
              shadow: '#BE185D',
              rim: '#831843',
              ribbon: '#F9A8D4',
            }}
            animClass="anim-balloon-b"
            animDelay="0.6s"
            ribbonLength={115}
          />
          <RealisticBalloon
            gradId={`${uid}-aero3`}
            cx={1098}
            cy={134}
            scale={1.04}
            tiltDeg={6}
            palette={{
              highlight: '#D1FAE5',
              mid: '#10B981',
              shadow: '#047857',
              rim: '#064E3B',
              ribbon: '#6EE7B7',
            }}
            animClass="anim-balloon-c"
            animDelay="0.3s"
            ribbonLength={125}
          />
          <RealisticBalloon
            gradId={`${uid}-aero4`}
            cx={1020}
            cy={184}
            scale={0.86}
            tiltDeg={-7}
            palette={{
              highlight: '#FEF3C7',
              mid: accent,
              shadow: '#B45309',
              rim: '#78350F',
              ribbon: '#FDE68A',
            }}
            animClass="anim-balloon-a"
            animDelay="0.9s"
            ribbonLength={115}
          />

          <rect x="20" y="20" width="1160" height="760" rx="22" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.72" />
        </svg>
      )}

      {/* 22. Swiss Mathematical Grid & Atelier Registration */}
      {artStyle === 'swiss_grid_atelier' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <pattern id={`swiss-grid-${uid}`} width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke={text} strokeWidth="0.8" strokeOpacity="0.09" />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill={`url(#swiss-grid-${uid})`} />

          {/* Architectural Swiss Accent Column & Horizon Rule */}
          <line x1="60" y1="0" x2="60" y2="800" stroke={accent} strokeWidth="2" strokeOpacity="0.32" />
          <line x1="0" y1="740" x2="1200" y2="740" stroke={accent} strokeWidth="1.5" strokeOpacity="0.30" />
          <circle cx="1095" cy="115" r="78" fill="none" stroke={accent} strokeWidth="1.5" strokeOpacity="0.35" />
          <circle cx="1095" cy="115" r="5" fill={accent} opacity="0.75" />

          {/* Corner Crop Marks */}
          {[
            'M28 42 H54 M42 28 V54',
            'M1146 42 H1172 M1158 28 V54',
            'M28 758 H54 M42 746 V772',
            'M1146 758 H1172 M1158 746 V772',
          ].map((d, idx) => (
            <path key={idx} d={d} stroke={accent} strokeWidth="1.8" opacity="0.7" />
          ))}
        </svg>
      )}
    </div>
  );
}
