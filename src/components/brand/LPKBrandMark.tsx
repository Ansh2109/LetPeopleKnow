import { SITE_CONFIG } from '../../config/site';

interface LPKLogoBadgeProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  tilted?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-9 w-[68px] rounded-md',
  md: 'h-11 w-[84px] rounded-lg',
  lg: 'h-[76px] w-[144px] rounded-xl',
  xl: 'h-[112px] w-[212px] rounded-2xl',
} as const;

/**
 * Displays the official uploaded LPK stitched-collage logo cropped cleanly around
 * the L·P·K artwork on its tactile archival paper surface, with subtle stitched seam accents.
 */
export function LPKLogoBadge({
  size = 'sm',
  tilted = true,
  className = '',
}: LPKLogoBadgeProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-[#E2DFD5] bg-[#F5F4F0] shadow-[0_6px_20px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out ${
        SIZE_MAP[size]
      } ${tilted ? '-rotate-2 group-hover:rotate-0' : ''} ${className}`}
    >
      <img
        src={SITE_CONFIG.logoUrl}
        alt="LPK — Let People Know Logo"
        referrerPolicy="no-referrer"
        draggable={false}
        className="h-full w-full object-cover object-[50%_53%] scale-[1.06]"
      />
      {/* Delicate hand-stitched corner thread accent echoing the LPK logo seams */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="pointer-events-none absolute top-0.5 left-0.5 h-3 w-3 opacity-70"
      >
        <path
          d="M2 8L8 2M4 11L11 4"
          stroke="#C8B08A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

interface LetPeopleKnowWordmarkProps {
  size?: 'nav' | 'footer' | 'hero';
  className?: string;
}

/**
 * Signature editorial "Let People Know®" typography echoing the hand-cut collage
 * & neon-billboard LetPeopleKnow lockup embedded inside the official LPK logo.
 */
export function LetPeopleKnowWordmark({
  size = 'nav',
  className = '',
}: LetPeopleKnowWordmarkProps) {
  if (size === 'hero') {
    return (
      <span
        className={`inline-flex items-baseline gap-2 font-display font-extrabold tracking-tight ${className}`}
      >
        <span className="text-white">Let</span>
        <span className="rounded-md bg-[#F5F4F0] px-2.5 py-0.5 text-[#101010] -rotate-1 shadow-md">
          People
        </span>
        <span className="italic text-[#C5FF45]">Know®</span>
      </span>
    );
  }

  if (size === 'footer') {
    return (
      <span
        className={`inline-flex items-baseline gap-1.5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${className}`}
      >
        <span className="text-white">Let</span>
        <span className="rounded bg-[#F5F4F0] px-2 py-0.5 text-[#101010] -rotate-1">
          People
        </span>
        <span className="italic text-[#C5FF45]">Know®</span>
      </span>
    );
  }

  // Nav variant: single-line crisp lockup
  return (
    <span
      className={`inline-flex items-baseline gap-1 font-display text-base font-extrabold tracking-tight whitespace-nowrap sm:text-[18px] ${className}`}
    >
      <span className="text-white">Let</span>
      <span className="rounded-[4px] bg-[#F5F4F0] px-1.5 py-[1px] text-[#101010] leading-none">
        People
      </span>
      <span className="italic text-[#C5FF45]">Know®</span>
    </span>
  );
}
