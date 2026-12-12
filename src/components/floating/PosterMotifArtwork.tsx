import { PosterMotif } from '../../types';

interface PosterMotifArtworkProps {
  motif: PosterMotif;
  accent?: boolean;
}

/**
 * Minimalist architectural geometric SVG art for typographic poster cards.
 * Keeps card surfaces crisp, sharp, and domain-native with zero generic gradients.
 */
export function PosterMotifArtwork({ motif, accent = false }: PosterMotifArtworkProps) {
  const strokePrimary = accent ? '#C5FF45' : '#3A3A3A';
  const strokeSecondary = accent ? 'rgba(197, 255, 69, 0.22)' : 'rgba(255, 255, 255, 0.08)';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 320"
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-85 transition-transform duration-500 ease-out group-hover:scale-105"
      preserveAspectRatio="xMidYMid slice"
    >
      {motif === 'grid-lines' && (
        <g>
          <line x1="64" y1="0" x2="64" y2="320" stroke={strokeSecondary} strokeWidth="1" />
          <line x1="160" y1="0" x2="160" y2="320" stroke={strokeSecondary} strokeWidth="1" />
          <line x1="256" y1="0" x2="256" y2="320" stroke={strokeSecondary} strokeWidth="1" />
          <line x1="0" y1="80" x2="320" y2="80" stroke={strokeSecondary} strokeWidth="1" />
          <line x1="0" y1="160" x2="320" y2="160" stroke={strokeSecondary} strokeWidth="1" />
          <line x1="0" y1="240" x2="320" y2="240" stroke={strokeSecondary} strokeWidth="1" />
          <rect
            x="160"
            y="80"
            width="96"
            height="80"
            stroke={strokePrimary}
            strokeWidth="1.25"
            fill={accent ? 'rgba(197, 255, 69, 0.05)' : 'rgba(255,255,255,0.02)'}
          />
        </g>
      )}

      {motif === 'concentric-rings' && (
        <g>
          <circle cx="240" cy="84" r="136" stroke={strokeSecondary} strokeWidth="1" />
          <circle cx="240" cy="84" r="96" stroke={strokeSecondary} strokeWidth="1" />
          <circle cx="240" cy="84" r="56" stroke={strokePrimary} strokeWidth="1.25" />
          <circle cx="240" cy="84" r="18" stroke={strokePrimary} strokeWidth="1.25" />
        </g>
      )}

      {motif === 'diagonal-slash' && (
        <g>
          <line x1="-20" y1="260" x2="260" y2="-20" stroke={strokeSecondary} strokeWidth="1" />
          <line x1="40" y1="320" x2="320" y2="40" stroke={strokePrimary} strokeWidth="1.35" />
          <line x1="110" y1="340" x2="340" y2="110" stroke={strokeSecondary} strokeWidth="1" />
          <rect x="218" y="34" width="66" height="66" stroke={strokeSecondary} strokeWidth="1" />
        </g>
      )}

      {motif === 'monolith-bars' && (
        <g>
          <rect x="208" y="28" width="18" height="142" stroke={strokeSecondary} strokeWidth="1" />
          <rect
            x="236"
            y="52"
            width="18"
            height="142"
            stroke={strokePrimary}
            strokeWidth="1.25"
            fill={accent ? 'rgba(197, 255, 69, 0.06)' : 'none'}
          />
          <rect x="264" y="76" width="18" height="142" stroke={strokeSecondary} strokeWidth="1" />
          <line x1="24" y1="194" x2="180" y2="194" stroke={strokeSecondary} strokeWidth="1" />
        </g>
      )}

      {motif === 'crosshair-axis' && (
        <g>
          <line x1="224" y1="16" x2="224" y2="184" stroke={strokeSecondary} strokeWidth="1" />
          <line x1="140" y1="100" x2="308" y2="100" stroke={strokeSecondary} strokeWidth="1" />
          <circle cx="224" cy="100" r="46" stroke={strokePrimary} strokeWidth="1.25" />
          <path d="M214 100H234M224 90V110" stroke={strokePrimary} strokeWidth="1.25" />
        </g>
      )}

      {motif === 'stepped-frame' && (
        <g>
          <rect x="132" y="24" width="160" height="160" stroke={strokeSecondary} strokeWidth="1" />
          <rect x="156" y="48" width="112" height="112" stroke={strokePrimary} strokeWidth="1.25" />
          <rect x="180" y="72" width="64" height="64" stroke={strokeSecondary} strokeWidth="1" />
        </g>
      )}
    </svg>
  );
}
