export interface BalloonPalette {
  highlight: string;
  mid: string;
  shadow: string;
  rim: string;
  ribbon: string;
}

interface RealisticBalloonProps {
  gradId: string;
  cx: number;
  cy: number;
  scale?: number;
  tiltDeg?: number;
  opacity?: number;
  palette: BalloonPalette;
  animClass?: string;
  animDelay?: string;
  ribbonLength?: number;
  showShadow?: boolean;
}

/**
 * Renders a photorealistic SVG 3D helium balloon with organic pear silhouette,
 * multi-stop radial specular shading, curved glossy window reflection,
 * ambient rim bounce light, gathered latex knot collar, and curled satin ribbon.
 */
export function RealisticBalloon({
  gradId,
  cx,
  cy,
  scale = 1,
  tiltDeg = 0,
  opacity = 0.96,
  palette,
  animClass = 'anim-balloon-a',
  animDelay,
  ribbonLength = 128,
  showShadow = true,
}: RealisticBalloonProps) {
  const stringEnd = ribbonLength;
  const waveA = Math.round(ribbonLength * 0.28);
  const waveB = Math.round(ribbonLength * 0.64);

  return (
    <g
      transform={`translate(${cx}, ${cy}) rotate(${tiltDeg}) scale(${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={gradId} cx="33%" cy="28%" r="72%" fx="30%" fy="24%">
          <stop offset="0%" stopColor={palette.highlight} />
          <stop offset="28%" stopColor={palette.mid} />
          <stop offset="76%" stopColor={palette.shadow} />
          <stop offset="100%" stopColor={palette.rim} />
        </radialGradient>
        <linearGradient id={`${gradId}-gloss`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g className={animClass} style={animDelay ? {animationDelay: animDelay} : undefined}>
        {/* Soft ambient occlusion shadow for depth separation */}
        {showShadow && (
          <path
            d="M 4 -54 C 34 -54, 48 -24, 46 6 C 44 34, 24 55, 4 64 C -16 55, -36 34, -38 6 C -40 -24, -26 -54, 4 -54 Z"
            fill="rgba(0,0,0,0.22)"
            transform="translate(3, 6)"
          />
        )}

        {/* Curled Satin Ribbon Tail */}
        <path
          d={`M 0 66 C -11 ${66 + waveA * 0.55}, 12 ${66 + waveA}, -7 ${66 + waveB} C -16 ${66 + waveB + 14}, 9 ${66 + stringEnd * 0.88}, -3 ${66 + stringEnd}`}
          fill="none"
          stroke={palette.ribbon}
          strokeWidth="1.9"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d={`M 0.8 66 C -10 ${66 + waveA * 0.55}, 13 ${66 + waveA}, -6 ${66 + waveB}`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Gathered Neck & Latex Knot Collar */}
        <path
          d="M -5.5 63 L 5.5 63 L 7.5 68.5 C 3 70.5, -3 70.5, -7.5 68.5 Z"
          fill={palette.shadow}
        />
        <ellipse cx="0" cy="63" rx="5.2" ry="2.6" fill={palette.mid} />
        <ellipse cx="0" cy="68.5" rx="3.4" ry="2.2" fill={palette.rim} />

        {/* Organic Teardrop / Pear-Shaped Balloon Body */}
        <path
          d="M 0 -58 C 31 -58, 46 -27, 44 3 C 42 31, 21 53, 0 62.5 C -21 53, -42 31, -44 3 C -46 -27, -31 -58, 0 -58 Z"
          fill={`url(#${gradId})`}
        />

        {/* Ambient Rim-Bounce Highlight Along Lower-Right Edge */}
        <path
          d="M 35 -10 C 39 14, 29 39, 10 52 C 23 40, 32 18, 30 -8 Z"
          fill={palette.highlight}
          opacity="0.22"
        />

        {/* Primary Curved Specular Window Reflection */}
        <path
          d="M -23 -36 C -15 -47, -2 -49, 4 -44 C -4 -41, -15 -30, -21 -14 C -27 -18, -28 -28, -23 -36 Z"
          fill={`url(#${gradId}-gloss)`}
        />

        {/* Crisp Pinpoint Studio Catchlight */}
        <ellipse
          cx="-24"
          cy="-7"
          rx="3.4"
          ry="5.8"
          transform="rotate(-10 -24 -7)"
          fill="#FFFFFF"
          opacity="0.46"
        />
      </g>
    </g>
  );
}
