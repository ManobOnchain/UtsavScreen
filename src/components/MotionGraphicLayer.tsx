import {useId} from 'react';
import type {
  BgMotionEffectId,
  MotionGraphicId,
  MotionIntensity,
  MotionSpeed,
  TickerDisplayStyle,
  TickerVisibilityMode,
} from '../types';
import {RealisticBalloon} from './RealisticBalloon';

interface MotionGraphicLayerProps {
  motionPreset: MotionGraphicId;
  accent: string;
  accentText: string;
  tickerText: string;
  motionSpeed?: MotionSpeed;
  motionIntensity?: MotionIntensity;
  showTickerOverride?: TickerVisibilityMode;
  tickerStyle?: TickerDisplayStyle;
  bgMotionEffect?: BgMotionEffectId;
  showParticles?: boolean;
  showEdgeGlow?: boolean;
}

export function MotionGraphicLayer({
  motionPreset,
  accent,
  accentText,
  tickerText,
  motionSpeed = 'normal',
  motionIntensity = 'medium',
  showTickerOverride = 'auto',
  tickerStyle = 'marquee',
  bgMotionEffect = 'none',
  showParticles = true,
  showEdgeGlow = true,
}: MotionGraphicLayerProps) {
  const uid = useId().replace(/:/g, '');

  const presetHasTicker =
    motionPreset === 'ad_billboard' ||
    motionPreset === 'board_ticker' ||
    motionPreset === 'shop_flash_sale' ||
    motionPreset === 'kinetic_menu' ||
    motionPreset === 'promo_pulse';

  const hasTicker =
    showTickerOverride === 'on'
      ? true
      : showTickerOverride === 'off'
        ? false
        : presetHasTicker;

  const hasBgEffect = bgMotionEffect && bgMotionEffect !== 'none';

  if ((!motionPreset || motionPreset === 'none') && !hasTicker && !hasBgEffect) return null;

  const cleanTicker = tickerText.trim() || 'LIVE DISPLAY';
  const unitRepeats = cleanTicker.length < 44 ? 3 : cleanTicker.length < 95 ? 2 : 1;
  const marqueeHalf = Array.from({length: unitRepeats}, () => `${cleanTicker}   ◆   `).join('');
  const baseSeconds = Math.max(42, Math.min(115, Math.round(marqueeHalf.length * 0.68)));
  const speedMultiplier = motionSpeed === 'slow' ? 1.65 : motionSpeed === 'fast' ? 0.65 : 1.0;
  const tickerDurationSec = Math.round(baseSeconds * speedMultiplier);

  const intensityOpacity =
    motionIntensity === 'subtle' ? 0.52 : motionIntensity === 'vivid' ? 1 : 0.84;

  const hasSheen =
    showEdgeGlow &&
    (motionPreset === 'kinetic_menu' ||
      motionPreset === 'promo_pulse' ||
      motionPreset === 'shop_flash_sale' ||
      motionPreset === 'ad_billboard' ||
      motionPreset === 'birthday_gala');

  const tickerTag =
    motionPreset === 'kinetic_menu'
      ? 'CHEF MENU'
      : motionPreset === 'shop_flash_sale'
        ? 'FLASH DEAL'
        : motionPreset === 'promo_pulse'
          ? 'HOT OFFER'
          : motionPreset === 'ad_billboard'
            ? 'SPOTLIGHT'
            : motionPreset === 'birthday_gala'
              ? 'CELEBRATION'
              : 'LIVE NOTICE';

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-[4]"
      style={{opacity: intensityOpacity}}
      aria-hidden="true"
    >
      {/* Glossy Commercial & Celebration Light Sheen Sweep */}
      {hasSheen && (
        <div
          className="anim-sheen-sweep absolute inset-y-0 left-0 w-1/3"
          style={{
            backgroundImage: `linear-gradient(90deg, transparent 0%, ${accent}1A 45%, rgba(255,255,255,0.24) 50%, ${accent}14 55%, transparent 100%)`,
            animationDuration:
              motionSpeed === 'slow' ? '8s' : motionSpeed === 'fast' ? '3.8s' : '5.6s',
          }}
        />
      )}

      {/* Custom Background Ambient Motion Overlay */}
      {hasBgEffect && (
        <svg className="h-full w-full absolute inset-0" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`custom-bg-orb-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>
          {bgMotionEffect === 'aurora_drift' && (
            <>
              <circle cx="260" cy="210" r="240" fill={`url(#custom-bg-orb-${uid})`} className="anim-aurora-wave" />
              <circle
                cx="950"
                cy="600"
                r="260"
                fill={`url(#custom-bg-orb-${uid})`}
                className="anim-aurora-wave"
                style={{animationDelay: '2.4s'}}
              />
            </>
          )}
          {bgMotionEffect === 'spotlight_sweep' && (
            <rect
              x="360"
              y="-140"
              width="280"
              height="1080"
              fill={accent}
              opacity="0.12"
              className="anim-promo-beam"
            />
          )}
          {bgMotionEffect === 'starfield_glow' &&
            [
              [140, 180, 0],
              [340, 640, 0.8],
              [620, 140, 1.4],
              [920, 220, 0.4],
              [1040, 610, 1.1],
              [490, 690, 1.7],
            ].map(([sx, sy, d], idx) => (
              <path
                key={`bgstar-${idx}`}
                d={`M${sx} ${Number(sy) - 8} L${Number(sx) + 2} ${Number(sy) - 2} L${Number(sx) + 8} ${sy} L${Number(sx) + 2} ${Number(sy) + 2} L${sx} ${Number(sy) + 8} L${Number(sx) - 2} ${Number(sy) + 2} L${Number(sx) - 8} ${sy} L${Number(sx) - 2} ${Number(sy) - 2} Z`}
                fill={accent}
                className="anim-twinkle"
                style={{animationDelay: `${d}s`}}
              />
            ))}
        </svg>
      )}

      {/* Top LED Billboard Edge Scan Lightbar for Commercial & Menu Motion Posters */}
      {showEdgeGlow &&
        (motionPreset === 'shop_flash_sale' ||
          motionPreset === 'ad_billboard' ||
          motionPreset === 'kinetic_menu' ||
          motionPreset === 'promo_pulse') && (
          <div className="absolute inset-x-0 top-0 h-[3px] overflow-hidden opacity-85">
            <div
              className="anim-billboard-scan h-full w-1/2 rounded-full"
              style={{
                backgroundImage: `linear-gradient(90deg, transparent, ${accent}, #FFFFFF, ${accent}, transparent)`,
                animationDuration:
                  motionSpeed === 'slow' ? '5.4s' : motionSpeed === 'fast' ? '2.5s' : '3.8s',
              }}
            />
          </div>
        )}

      {/* Birthday Gala Visual Animation: Swaying Bunting Flags, Realistic 3D Helium Balloons, Bokeh & Sparkles */}
      {motionPreset === 'birthday_gala' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`bg-glow-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.65" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Swaying Top Left & Top Right Celebration Bunting Garland */}
          <g className="anim-bunting-sway">
            <path d="M-10 8 Q 210 78 460 12" fill="none" stroke={accent} strokeWidth="2.2" opacity="0.7" />
            {[
              [42, 26, accent, 0],
              [106, 40, '#F472B6', 0.3],
              [174, 46, '#38BDF8', 0.6],
              [244, 44, '#FACC15', 0.9],
              [314, 38, accent, 0.2],
              [384, 27, '#F472B6', 0.5],
            ].map(([fx, fy, col, delay], i) => (
              <g key={`bl-${i}`}>
                <polygon
                  points={`${Number(fx) - 18},${Number(fy) - 8} ${Number(fx) + 18},${Number(fy) - 4} ${fx},${Number(fy) + 28}`}
                  fill={String(col)}
                  opacity="0.78"
                />
                <circle
                  cx={fx}
                  cy={Number(fy) - 6}
                  r="4.5"
                  fill="#FEF08A"
                  className="anim-twinkle"
                  style={{animationDelay: `${delay}s`}}
                />
              </g>
            ))}
          </g>

          <g className="anim-bunting-sway" style={{animationDelay: '0.6s'}}>
            <path d="M740 12 Q 990 78 1210 8" fill="none" stroke={accent} strokeWidth="2.2" opacity="0.7" />
            {[
              [816, 27, '#F472B6', 0.4],
              [886, 38, accent, 0.8],
              [956, 44, '#FACC15', 0.1],
              [1026, 46, '#38BDF8', 0.5],
              [1094, 40, '#F472B6', 0.9],
              [1158, 26, accent, 0.3],
            ].map(([fx, fy, col, delay], i) => (
              <g key={`br-${i}`}>
                <polygon
                  points={`${Number(fx) - 18},${Number(fy) - 4} ${Number(fx) + 18},${Number(fy) - 8} ${fx},${Number(fy) + 28}`}
                  fill={String(col)}
                  opacity="0.78"
                />
                <circle
                  cx={fx}
                  cy={Number(fy) - 6}
                  r="4.5"
                  fill="#FEF08A"
                  className="anim-twinkle"
                  style={{animationDelay: `${delay}s`}}
                />
              </g>
            ))}
          </g>

          {/* Left Cluster: Photorealistic 3D Latex & Pearl Helium Balloons */}
          <RealisticBalloon
            gradId={`bd-l1-${uid}`}
            cx={50}
            cy={278}
            scale={0.72}
            tiltDeg={-9}
            opacity={0.78}
            animClass="anim-balloon-c"
            animDelay="1.1s"
            ribbonLength={115}
            palette={{
              highlight: '#E0F2FE',
              mid: '#38BDF8',
              shadow: '#0284C7',
              rim: '#075985',
              ribbon: '#BAE6FD',
            }}
          />
          <RealisticBalloon
            gradId={`bd-l2-${uid}`}
            cx={88}
            cy={225}
            scale={0.86}
            tiltDeg={6}
            opacity={0.86}
            animClass="anim-balloon-a"
            ribbonLength={135}
            palette={{
              highlight: '#FCE7F3',
              mid: '#F472B6',
              shadow: '#BE185D',
              rim: '#831843',
              ribbon: '#FBCFE8',
            }}
          />
          <RealisticBalloon
            gradId={`bd-l3-${uid}`}
            cx={64}
            cy={585}
            scale={0.82}
            tiltDeg={-5}
            opacity={0.82}
            animClass="anim-balloon-b"
            animDelay="0.6s"
            ribbonLength={120}
            palette={{
              highlight: '#FEF9C3',
              mid: '#FBBF24',
              shadow: '#B45309',
              rim: '#78350F',
              ribbon: '#FDE68A',
            }}
          />

          {/* Right Cluster: Photorealistic 3D Latex & Pearl Helium Balloons */}
          <RealisticBalloon
            gradId={`bd-r1-${uid}`}
            cx={1148}
            cy={288}
            scale={0.72}
            tiltDeg={9}
            opacity={0.78}
            animClass="anim-balloon-a"
            animDelay="1.5s"
            ribbonLength={115}
            palette={{
              highlight: '#FEF9C3',
              mid: '#FACC15',
              shadow: '#CA8A04',
              rim: '#854D0E',
              ribbon: '#FEF08A',
            }}
          />
          <RealisticBalloon
            gradId={`bd-r2-${uid}`}
            cx={1112}
            cy={232}
            scale={0.86}
            tiltDeg={-6}
            opacity={0.86}
            animClass="anim-balloon-b"
            animDelay="0.4s"
            ribbonLength={135}
            palette={{
              highlight: '#EDE9FE',
              mid: '#A78BFA',
              shadow: '#6D28D9',
              rim: '#4C1D95',
              ribbon: '#DDD6FE',
            }}
          />
          <RealisticBalloon
            gradId={`bd-r3-${uid}`}
            cx={1134}
            cy={585}
            scale={0.82}
            tiltDeg={5}
            opacity={0.82}
            animClass="anim-balloon-c"
            animDelay="0.9s"
            ribbonLength={120}
            palette={{
              highlight: '#FFE4E6',
              mid: '#FB7185',
              shadow: '#E11D48',
              rim: '#9F1239',
              ribbon: '#FECDD3',
            }}
          />

          {/* Luminous Floating Bokeh Orbs & Starlight */}
          {showParticles &&
            [
              [210, 175, 22, 0],
              [990, 185, 26, 1.1],
              [190, 620, 24, 0.7],
              [1015, 610, 20, 1.6],
            ].map(([bx, by, r, d], i) => (
              <circle
                key={`bk-${i}`}
                cx={bx}
                cy={by}
                r={r}
                fill={`url(#bg-glow-${uid})`}
                className="anim-bokeh-drift"
                style={{animationDelay: `${d}s`}}
              />
            ))}

          {showParticles &&
            [
              [140, 420, 0.2],
              [265, 130, 0.9],
              [940, 135, 0.5],
              [1060, 430, 1.3],
              [310, 710, 0.6],
              [890, 705, 1.7],
            ].map(([sx, sy, d], idx) => (
              <path
                key={`st-${idx}`}
                className="anim-sparkle-rise"
                style={{animationDelay: `${d}s`}}
                d={`M${sx} ${Number(sy) - 9} L${Number(sx) + 2.5} ${Number(sy) - 2.5} L${Number(sx) + 9} ${sy} L${Number(sx) + 2.5} ${Number(sy) + 2.5} L${sx} ${Number(sy) + 9} L${Number(sx) - 2.5} ${Number(sy) + 2.5} L${Number(sx) - 9} ${sy} L${Number(sx) - 2.5} ${Number(sy) - 2.5} Z`}
                fill={idx % 2 === 0 ? '#FEF08A' : accent}
              />
            ))}
        </svg>
      )}

      {/* Fairy Lights, Bokeh & Dream Glow */}
      {motionPreset === 'aurora_shimmer' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`aurora-orb-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.68" />
              <stop offset="55%" stopColor={accent} stopOpacity="0.28" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>

          <path
            d="M0 24 Q 300 96 600 28 T 1200 24"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="1.6"
            opacity="0.55"
          />
          {[
            [68, 40, 0],
            [156, 56, 0.4],
            [252, 62, 0.8],
            [350, 58, 0.2],
            [448, 46, 0.6],
            [540, 34, 1.0],
            [660, 22, 0.3],
            [752, 16, 0.7],
            [850, 14, 1.1],
            [948, 16, 0.5],
            [1044, 20, 0.9],
            [1132, 23, 0.1],
          ].map(([lx, ly, d], i) => (
            <g key={`fl-${i}`} className="anim-twinkle" style={{animationDelay: `${d}s`}}>
              <circle cx={lx} cy={ly} r="14" fill={`url(#aurora-orb-${uid})`} />
              <circle cx={lx} cy={ly} r="4.2" fill="#FEF9C3" />
            </g>
          ))}

          {[
            [120, 230, 34, 0],
            [1080, 210, 38, 1.1],
            [140, 610, 42, 0.6],
            [1060, 630, 36, 1.6],
            [590, 150, 28, 0.9],
            [610, 690, 30, 1.3],
          ].map(([ox, oy, or, d], i) => (
            <circle
              key={`orb-${i}`}
              cx={ox}
              cy={oy}
              r={or}
              fill={`url(#aurora-orb-${uid})`}
              className="anim-bokeh-drift"
              style={{animationDelay: `${d}s`}}
            />
          ))}
        </svg>
      )}

      {/* Restaurant & Cafe Kinetic Menu Motion Graphics */}
      {motionPreset === 'kinetic_menu' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <radialGradient id={`menu-glow-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Animated Flowing Laser Border Trace */}
          <rect
            x="16"
            y="16"
            width="1168"
            height="768"
            rx="16"
            fill="none"
            stroke={accent}
            strokeWidth="2"
            strokeDasharray="24 18 8 18"
            opacity="0.45"
            className="anim-dash-flow"
          />

          {/* Layered Culinary Steam & Aroma Plumes */}
          {[110, 175, 240, 960, 1025, 1090].map((sx, idx) => (
            <path
              key={sx}
              d={`M${sx} 710 Q${sx - 22} 650 ${sx + 8} 595 T${sx - 10} 495`}
              fill="none"
              stroke={accent}
              strokeWidth={idx % 2 === 0 ? '2.8' : '2'}
              strokeLinecap="round"
              opacity="0.42"
              className="anim-steam-rise"
              style={{animationDelay: `${idx * 0.65}s`}}
            />
          ))}

          {/* Floating Warm Spice & Ember Bokeh */}
          {[
            [120, 220, 26, 0],
            [1080, 240, 30, 0.9],
            [150, 560, 24, 1.4],
            [1050, 560, 28, 0.5],
          ].map(([bx, by, r, d], i) => (
            <circle
              key={`mbk-${i}`}
              cx={bx}
              cy={by}
              r={r}
              fill={`url(#menu-glow-${uid})`}
              className="anim-bokeh-drift"
              style={{animationDelay: `${d}s`}}
            />
          ))}

          {/* Sliding Motion Broadcast Chevrons (Top & Bottom Accent Flow) */}
          <g className="anim-chevron-slide" stroke={accent} strokeWidth="2.5" fill="none" strokeLinecap="round">
            <path d="M520 34 L532 42 L520 50" />
            <path d="M540 34 L552 42 L540 50" opacity="0.7" />
            <path d="M560 34 L572 42 L560 50" opacity="0.4" />
          </g>

          {/* Kinetic Corner HUD Brackets */}
          <g stroke={accent} strokeWidth="3" fill="none" opacity="0.7" className="anim-glow-breathe">
            <path d="M22 76 V22 H76" />
            <path d="M1124 22 H1178 V76" />
            <path d="M22 724 V778 H76" />
            <path d="M1124 778 H1178 V724" />
          </g>
        </svg>
      )}

      {/* Commercial Promo Sweep & Shop Offer Pulse Motion Graphics */}
      {motionPreset === 'promo_pulse' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`beam-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accent} stopOpacity="0" />
              <stop offset="50%" stopColor={accent} stopOpacity="0.28" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Sweeping Diagonal Broadcast Beams */}
          <rect
            x="220"
            y="-120"
            width="240"
            height="1040"
            fill={`url(#beam-grad-${uid})`}
            className="anim-promo-beam"
          />
          <rect
            x="760"
            y="-120"
            width="180"
            height="1040"
            fill={`url(#beam-grad-${uid})`}
            className="anim-promo-beam"
            style={{animationDelay: '2.6s'}}
          />

          {/* Triple Expanding Sonar Deal Pulse Rings Around Offer Corner */}
          <circle
            cx="1055"
            cy="125"
            r="95"
            fill="none"
            stroke={accent}
            strokeWidth="2.4"
            className="anim-sonar-ring"
          />
          <circle
            cx="1055"
            cy="125"
            r="130"
            fill="none"
            stroke={accent}
            strokeWidth="1.8"
            className="anim-sonar-ring"
            style={{animationDelay: '1s'}}
          />
          <circle
            cx="1055"
            cy="125"
            r="175"
            fill="none"
            stroke={accent}
            strokeWidth="1.8"
            strokeDasharray="10 10"
            opacity="0.4"
            className="anim-spin-slow"
          />

          {/* Bottom-Left Kinetic Motion Ring & Sliding Chevrons */}
          <circle
            cx="155"
            cy="665"
            r="120"
            fill="none"
            stroke={accent}
            strokeWidth="1.8"
            strokeDasharray="14 8"
            opacity="0.34"
            className="anim-spin-slow"
          />
          <g className="anim-chevron-slide" stroke={accent} strokeWidth="3" fill="none" strokeLinecap="round">
            <path d="M980 742 L994 752 L980 762" />
            <path d="M1002 742 L1016 752 L1002 762" opacity="0.75" />
            <path d="M1024 742 L1038 752 L1024 762" opacity="0.45" />
          </g>

          {/* Rising Commercial Sparkle Glints */}
          {[
            [180, 240, 0],
            [920, 290, 0.7],
            [260, 610, 1.3],
            [990, 580, 0.4],
          ].map(([sx, sy, d], idx) => (
            <path
              key={`ps-${idx}`}
              className="anim-sparkle-rise"
              style={{animationDelay: `${d}s`}}
              d={`M${sx} ${Number(sy) - 10} L${Number(sx) + 3} ${Number(sy) - 3} L${Number(sx) + 10} ${sy} L${Number(sx) + 3} ${Number(sy) + 3} L${sx} ${Number(sy) + 10} L${Number(sx) - 3} ${Number(sy) + 3} L${Number(sx) - 10} ${sy} L${Number(sx) - 3} ${Number(sy) - 3} Z`}
              fill={accent}
            />
          ))}
        </svg>
      )}

      {/* Shop Mega Flash Sale Motion Graphics: Deal Prisms, Sonar Rings, Flowing Frame & Live Offer Ticker */}
      {motionPreset === 'shop_flash_sale' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`flash-beam-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accent} stopOpacity="0" />
              <stop offset="50%" stopColor={accent} stopOpacity="0.24" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Animated Kinetic Dashes Border */}
          <rect
            x="14"
            y="14"
            width="1172"
            height="746"
            rx="14"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
            strokeDasharray="18 14"
            opacity="0.52"
            className="anim-dash-flow"
          />

          {/* Diagonal Commercial Spotlight Beam */}
          <rect
            x="450"
            y="-140"
            width="280"
            height="1080"
            fill={`url(#flash-beam-${uid})`}
            className="anim-promo-beam"
          />

          {/* Expanding Flash-Sale Pulse Rings */}
          <circle
            cx="1065"
            cy="120"
            r="84"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
            className="anim-sonar-ring"
          />
          <circle
            cx="1065"
            cy="120"
            r="125"
            fill="none"
            stroke={accent}
            strokeWidth="1.6"
            className="anim-sonar-ring"
            style={{animationDelay: '1.1s'}}
          />

          {/* Floating Animated Deal Starbursts & Geometric Prisms */}
          <g className="anim-tag-float" opacity="0.72">
            <polygon
              points="76,175 86,195 108,198 92,213 96,235 76,225 56,235 60,213 44,198 66,195"
              fill={accent}
            />
          </g>
          <g className="anim-tag-float" style={{animationDelay: '1.4s'}} opacity="0.65">
            <rect
              x="1096"
              y="555"
              width="34"
              height="34"
              rx="6"
              fill="none"
              stroke={accent}
              strokeWidth="2.8"
              transform="rotate(24 1113 572)"
            />
          </g>
          <g className="anim-tag-float" style={{animationDelay: '0.7s'}} opacity="0.68">
            <polygon
              points="88,585 112,625 64,625"
              fill="none"
              stroke={accent}
              strokeWidth="2.8"
            />
          </g>

          {/* Moving Broadcast Chevrons */}
          <g className="anim-chevron-slide" stroke={accent} strokeWidth="3" fill="none" strokeLinecap="round">
            <path d="M56 710 L70 720 L56 730" />
            <path d="M78 710 L92 720 L78 730" opacity="0.75" />
            <path d="M100 710 L114 720 L100 730" opacity="0.45" />
          </g>
        </svg>
      )}

      {/* Company Ad Billboard: Chasing LED Perimeter, Spotlight Sweeps, HUD Trace & Scrolling Ticker */}
      {motionPreset === 'ad_billboard' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`ad-beam-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accent} stopOpacity="0" />
              <stop offset="50%" stopColor={accent} stopOpacity="0.22" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Dual Sweeping Billboard Spotlights */}
          <rect
            x="240"
            y="-140"
            width="220"
            height="1080"
            fill={`url(#ad-beam-${uid})`}
            className="anim-promo-beam"
          />
          <rect
            x="780"
            y="-140"
            width="190"
            height="1080"
            fill={`url(#ad-beam-${uid})`}
            className="anim-promo-beam"
            style={{animationDelay: '3s'}}
          />

          {/* Flowing Kinetic Broadcast Frame */}
          <rect
            x="24"
            y="24"
            width="1152"
            height="730"
            rx="14"
            fill="none"
            stroke={accent}
            strokeWidth="1.8"
            strokeDasharray="30 16"
            opacity="0.42"
            className="anim-dash-flow"
          />

          {/* Chasing LED Marquee Bulbs Top, Bottom & Sides */}
          {[70, 170, 270, 370, 470, 570, 670, 770, 870, 970, 1070, 1130].map((cx, i) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy="14"
                r="4.2"
                fill={accent}
                className="anim-twinkle"
                style={{animationDelay: `${(i % 4) * 0.3}s`}}
              />
              <circle
                cx={cx}
                cy="764"
                r="4.2"
                fill={accent}
                className="anim-twinkle"
                style={{animationDelay: `${((i + 2) % 4) * 0.3}s`}}
              />
            </g>
          ))}
          {[140, 260, 380, 500, 620].map((cy, i) => (
            <g key={cy}>
              <circle
                cx="14"
                cy={cy}
                r="4"
                fill={accent}
                className="anim-twinkle"
                style={{animationDelay: `${(i % 4) * 0.35}s`}}
              />
              <circle
                cx="1186"
                cy={cy}
                r="4"
                fill={accent}
                className="anim-twinkle"
                style={{animationDelay: `${((i + 2) % 4) * 0.35}s`}}
              />
            </g>
          ))}

          {/* Expanding Radar Pulse Behind Offer Seal */}
          <circle
            cx="1060"
            cy="128"
            r="88"
            fill="none"
            stroke={accent}
            strokeWidth="2"
            className="anim-sonar-ring"
          />
        </svg>
      )}

      {/* Board & Kitchen Ticker: Flowing Kinetic Frame + Live Bottom Ticker */}
      {motionPreset === 'board_ticker' && (
        <svg className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <rect
            x="20"
            y="20"
            width="1160"
            height="736"
            rx="14"
            fill="none"
            stroke={accent}
            strokeWidth="1.8"
            strokeDasharray="20 14"
            opacity="0.38"
            className="anim-dash-flow"
          />
          <g className="anim-chevron-slide" stroke={accent} strokeWidth="2.5" fill="none" strokeLinecap="round">
            <path d="M1070 726 L1082 734 L1070 742" />
            <path d="M1090 726 L1102 734 L1090 742" opacity="0.7" />
          </g>
        </svg>
      )}

      {/* Live Billboard Ticker Bar (Slow Readable Marquee OR Full Static Banner) */}
      {hasTicker && (
        <div
          className={`pointer-events-auto absolute inset-x-0 bottom-0 flex items-center overflow-hidden py-1.5 text-[10px] sm:text-xs font-bold tracking-[0.08em] shadow-lg ${
            tickerStyle === 'static_wrap' ? 'whitespace-normal' : 'whitespace-nowrap uppercase'
          }`}
          style={{backgroundColor: accent, color: accentText}}
        >
          <span className="relative z-10 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.14em] shrink-0 border-e border-current/25">
            <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />
            <span>{tickerTag}</span>
          </span>
          {tickerStyle === 'static_wrap' ? (
            <div className="flex-1 px-3 py-0.5 leading-snug break-words text-center">
              {cleanTicker}
            </div>
          ) : (
            <div className="flex-1 overflow-hidden">
              <div
                className="anim-ticker-marquee motion-ticker-paused-hover inline-flex w-max"
                style={{animationDuration: `${tickerDurationSec}s`}}
              >
                <span className="pe-12">{marqueeHalf}</span>
                <span className="pe-12">{marqueeHalf}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
