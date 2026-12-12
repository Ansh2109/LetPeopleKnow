import { AnimatePresence, motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbSegment {
  label: string;
  onClick?: () => void;
  accent?: boolean;
}

interface BreadcrumbBarProps {
  segments: BreadcrumbSegment[];
  rightHint?: string;
}

/**
 * Animated editorial breadcrumb strip inspired by studio portfolio navigation.
 * Smoothly rolls its trailing active segment whenever the user drags categories
 * or transitions between pages.
 */
export function BreadcrumbBar({ segments, rightHint }: BreadcrumbBarProps) {
  const staticSegments = segments.slice(0, -1);
  const activeSegment = segments[segments.length - 1];

  return (
    <div className="border-b border-[#1E1E1E] bg-[#101010]/95">
      <div className="mx-auto flex h-11 max-w-[1440px] items-center justify-between gap-4 px-6 sm:px-10">
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-xs">
          {staticSegments.map((seg, idx) => (
            <div key={`${seg.label}-${idx}`} className="flex items-center gap-1.5 shrink-0">
              {seg.onClick ? (
                <button
                  type="button"
                  onClick={seg.onClick}
                  className="font-medium text-[#8C8C8C] transition-colors hover:text-white whitespace-nowrap cursor-pointer"
                >
                  {seg.label}
                </button>
              ) : (
                <span className="font-medium text-[#8C8C8C] whitespace-nowrap">
                  {seg.label}
                </span>
              )}
              <ChevronRight className="h-3 w-3 text-[#4A4A4A]" aria-hidden="true" />
            </div>
          ))}

          {activeSegment && (
            <div className="relative h-5 min-w-0 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeSegment.label}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className={`block truncate font-medium leading-5 ${
                    activeSegment.accent ? 'text-[#C5FF45]' : 'text-white'
                  }`}
                >
                  {activeSegment.label}
                </motion.span>
              </AnimatePresence>
            </div>
          )}
        </nav>

        {rightHint && (
          <div className="hidden overflow-hidden sm:block">
            <AnimatePresence mode="wait">
              <motion.span
                key={rightHint}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="block font-mono text-[11px] text-[#7E7E7E] tabular-nums whitespace-nowrap"
              >
                {rightHint}
              </motion.span>
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
