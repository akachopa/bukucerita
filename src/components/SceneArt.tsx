import { PALETTES } from "@/lib/palettes";
import type { Motif, Palette } from "@/types/story";

type Props = {
  palette: Palette;
  motif: Motif;
  location?: string;
  emotion?: string;
  title?: string;
  className?: string;
};

function motifPath(motif: Motif) {
  switch (motif) {
    case "kite":
      return "M120 70 L170 110 L120 150 L90 108 Z";
    case "star":
      return "M160 70 L172 104 L208 104 L180 126 L190 160 L160 140 L130 160 L140 126 L112 104 L148 104 Z";
    case "moon":
      return "M190 70 a55 55 0 1 0 0 110 a42 42 0 1 1 0 -110";
    case "cat":
      return "M110 150 q50 -90 100 0 v20 q-50 30 -100 0 z";
    case "tree":
      return "M160 70 q50 40 30 90 h-60 q-20 -50 30 -90 z";
    case "boat":
      return "M90 150 h140 l-20 30 h-100 z";
    case "candy":
      return "M120 110 h80 v40 h-80 z";
    case "planet":
      return "M160 80 a50 50 0 1 1 0.1 0";
    case "bike":
      return "M110 160 a22 22 0 1 0 0.1 0 M190 160 a22 22 0 1 0 0.1 0";
    case "bread":
      return "M100 130 q60 -40 120 0 v30 q-60 20 -120 0 z";
    case "cake":
      return "M110 140 h100 v30 h-100 z";
    case "bag":
      return "M125 110 h70 v70 h-70 z";
    case "prayer":
      return "M160 90 a28 28 0 1 0 0.1 0";
    case "garden":
      return "M90 160 q35 -70 70 0 q35 -70 70 0 q35 -70 70 0";
    case "rain":
      return "M120 80 q40 -30 80 0 q10 40 -40 70 q-50 -30 -40 -70";
    case "vase":
      return "M140 90 h40 l16 90 h-72 z";
    case "mountain":
      return "M70 180 L140 80 L190 140 L230 100 L270 180 Z";
    default:
      return "M160 80 a40 40 0 1 1 0.1 0";
  }
}

export function SceneArt({
  palette,
  motif,
  location = "home",
  emotion = "happy",
  title,
  className = "",
}: Props) {
  const colors = PALETTES[palette];
  const night = palette === "night" || palette === "ink" || location === "night-sky" || location === "space";

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={`g-${palette}-${motif}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={colors.from} />
            <stop offset="100%" stopColor={colors.to} />
          </linearGradient>
        </defs>
        <rect width="320" height="220" fill={`url(#g-${palette}-${motif})`} />
        <circle cx="60" cy="40" r={night ? 10 : 22} fill={colors.accent} opacity={night ? 0.9 : 0.35} />
        <circle cx="250" cy="30" r="46" fill="#fff" opacity="0.12" />
        <circle cx="280" cy="180" r="50" fill="#000" opacity="0.08" />
        {location === "space" || location === "night-sky"
          ? Array.from({ length: 18 }).map((_, i) => (
              <circle
                key={i}
                cx={20 + ((i * 47) % 300)}
                cy={18 + ((i * 29) % 120)}
                r={i % 3 === 0 ? 1.8 : 1.1}
                fill={colors.accent}
              />
            ))
          : null}
        <path d={motifPath(motif)} fill={colors.accent} opacity="0.92" />
        <ellipse cx="160" cy="188" rx="78" ry="12" fill="#000" opacity="0.12" />
        <circle cx="132" cy="168" r="16" fill="#fff" opacity="0.88" />
        <circle cx="188" cy="168" r="16" fill="#fff" opacity="0.88" />
        <circle cx="132" cy="168" r="6" fill={colors.ink} />
        <circle cx="188" cy="168" r="6" fill={colors.ink} />
        <path
          d={
            emotion === "worried" || emotion === "sad"
              ? "M145 196 q15 -8 30 0"
              : "M145 192 q15 12 30 0"
          }
          stroke={colors.ink}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      {title ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/35 to-transparent p-3 text-sm font-semibold text-white">
          {title}
        </div>
      ) : null}
    </div>
  );
}
