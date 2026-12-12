import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

interface CinematicIntroProps {
  visible: boolean;
  onComplete: () => void;
}

export function CinematicIntro({ visible, onComplete }: CinematicIntroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);
  const [exiting, setExiting] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [progress, setProgress] = useState(0);

  const triggerWipeExit = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 820);
  }, [onComplete]);

  useEffect(() => {
    if (!visible) {
      completedRef.current = false;
      setExiting(false);
      setProgress(0);
      setVideoFailed(false);
      return;
    }

    // Respect prefers-reduced-motion with a crisp, immediate reveal
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const quickTimer = window.setTimeout(triggerWipeExit, 450);
      return () => window.clearTimeout(quickTimer);
    }

    // Safety ceiling so visitors are never blocked if autoplay stalls
    const safetyTimer = window.setTimeout(triggerWipeExit, 5800);

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setVideoFailed(true);
          window.setTimeout(triggerWipeExit, 1750);
        });
      }
    }

    return () => {
      window.clearTimeout(safetyTimer);
    };
  }, [visible, triggerWipeExit]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress(Math.min(1, video.currentTime / video.duration));
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="lpk-cinematic-intro"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          animate={
            exiting
              ? {
                  clipPath: 'inset(0% 0% 100% 0%)',
                  opacity: 1,
                }
              : {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  opacity: 1,
                }
          }
          transition={{
            duration: 0.82,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#101010]"
          role="dialog"
          aria-modal="true"
          aria-label="Let People Know Brand Introduction"
        >
          {!videoFailed ? (
            <motion.video
              ref={videoRef}
              src={SITE_CONFIG.introVideoUrl}
              muted
              playsInline
              autoPlay
              preload="auto"
              onEnded={triggerWipeExit}
              onTimeUpdate={handleTimeUpdate}
              onError={() => {
                setVideoFailed(true);
                window.setTimeout(triggerWipeExit, 1650);
              }}
              animate={exiting ? { scale: 1.06 } : { scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover"
            />
          ) : (
            /* Kinetic typography fallback if browser blocks video playback */
            <div className="flex flex-col items-center justify-center px-6 text-center">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-xs tracking-[0.22em] text-[#C5FF45]"
              >
                LPK.IN
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 font-display text-5xl font-extrabold tracking-tight text-white sm:text-7xl"
              >
                LET PEOPLE KNOW®
              </motion.h1>
            </div>
          )}

          {/* Subtle dark vignette strictly along bottom edge so skip button always has WCAG AA contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
          />

          {/* Bottom bar: subtle progress hairline + clean Skip button */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-6 px-6 py-6 sm:px-10">
            <div className="flex items-center gap-4">
              <span className="font-display text-sm font-semibold tracking-tight text-white whitespace-nowrap">
                LET PEOPLE KNOW®
              </span>
              <div className="hidden h-px w-28 overflow-hidden bg-white/25 sm:block">
                <div
                  className="h-full bg-[#C5FF45] transition-transform duration-150 origin-left"
                  style={{ transform: `scaleX(${Math.max(0.05, progress)})` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={triggerWipeExit}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#101010]/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-[#C5FF45] hover:bg-[#C5FF45] hover:text-[#101010] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Skip Intro</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
