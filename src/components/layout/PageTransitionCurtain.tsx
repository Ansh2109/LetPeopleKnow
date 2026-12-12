import { AnimatePresence, motion } from 'motion/react';
import { LPKLogoBadge, LetPeopleKnowWordmark } from '../brand/LPKBrandMark';

interface PageTransitionCurtainProps {
  transitionLabel: string | null;
}

/**
 * Swift, studio-grade dark obsidian curtain transition between top-level pages,
 * anchored by the official LPK stitched-collage logo and Let People Know® wordmark.
 */
export function PageTransitionCurtain({ transitionLabel }: PageTransitionCurtainProps) {
  return (
    <AnimatePresence>
      {transitionLabel && (
        <motion.div
          key={transitionLabel}
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.34, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C0C0C] px-6 text-center"
        >
          <div className="absolute inset-x-0 top-0 h-[2px] bg-[#C5FF45]" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.24, delay: 0.03, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5"
          >
            <LPKLogoBadge size="lg" tilted={false} />
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            {transitionLabel}
          </motion.span>
          <div className="mt-3">
            <LetPeopleKnowWordmark size="nav" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
