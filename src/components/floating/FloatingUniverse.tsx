import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MoveHorizontal,
  Sparkles,
} from 'lucide-react';
import { Category, Prompt } from '../../types';
import { CATEGORIES } from '../../data/categories';
import { getPromptCountForCategory, getPromptsForCategory } from '../../data/prompts';
import { PosterMotifArtwork } from './PosterMotifArtwork';
import { FloatingPromptCard } from './FloatingCard';
import { LPKLogoBadge } from '../brand/LPKBrandMark';

interface FloatingUniverseProps {
  mode: 'special' | 'all-categories' | 'category';
  activeCategorySlug?: string;
  onSelectMode: (
    mode: 'special' | 'all-categories' | 'category',
    categorySlug?: string
  ) => void;
  onCenteredCategoryChange?: (category: Category) => void;
  onOpenPrompt: (prompt: Prompt) => void;
  onOpenSearch: () => void;
  onScrollToNiches: () => void;
}

function wrapDelta(raw: number, total: number): number {
  let d = ((raw % total) + total) % total;
  if (d > total / 2) d -= total;
  return d;
}

function wrapIndex(index: number, total: number): number {
  return ((index % total) + total) % total;
}

/**
 * Aanstekelijk-inspired Centered Infinite Spatial Universe.
 * Starts with LPK Special dead-center flanked on LEFT and RIGHT by all other categories,
 * with expressive 60fps floating wave physics, velocity banking, centered kinetic typography,
 * and synchronized floating prompt deck below.
 */
export function FloatingUniverse({
  mode,
  activeCategorySlug,
  onSelectMode,
  onCenteredCategoryChange,
  onOpenPrompt,
  onOpenSearch,
  onScrollToNiches,
}: FloatingUniverseProps) {
  const total = CATEGORIES.length;

  const initialIndex = useMemo(() => {
    if (mode === 'category' && activeCategorySlug) {
      const idx = CATEGORIES.findIndex((c) => c.slug === activeCategorySlug);
      if (idx >= 0) return idx;
    }
    return 0; // LPK Special dead-center
  }, [mode, activeCategorySlug]);

  const [centeredIndex, setCenteredIndex] = useState<number>(initialIndex);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [cursorState, setCursorState] = useState<{
    visible: boolean;
    label: 'Drag' | 'Explore';
    pressing: boolean;
  }>({ visible: false, label: 'Drag', pressing: false });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const promptDeckRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  // Mutable 60fps physics state (zero React re-renders during drag/glide)
  const phys = useRef({
    currentPos: initialIndex,
    targetPos: initialIndex,
    velocity: 0,
    isDragging: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    dragDistance: 0,
    lockAxis: null as 'x' | 'y' | null,
    didDrag: false,
    lastReportedIndex: initialIndex,
    cursorX: 0,
    cursorY: 0,
    cursorTargetX: 0,
    cursorTargetY: 0,
  });

  // Sync when external route / breadcrumb / rail chooses a category
  useEffect(() => {
    const p = phys.current;
    const currentWrapped = wrapIndex(Math.round(p.targetPos), total);
    if (currentWrapped !== initialIndex) {
      const delta = wrapDelta(initialIndex - p.targetPos, total);
      p.targetPos += delta;
      p.velocity = 0;
    }
  }, [initialIndex, total]);

  const centeredCategory: Category = CATEGORIES[centeredIndex] ?? CATEGORIES[0];
  const activePrompts: Prompt[] = useMemo(
    () => getPromptsForCategory(centeredCategory.id),
    [centeredCategory.id]
  );

  useEffect(() => {
    onCenteredCategoryChange?.(centeredCategory);
  }, [centeredCategory, onCenteredCategoryChange]);

  // Smooth jump to any category index via shortest circular path
  const glideToCategoryIndex = useCallback(
    (targetIdx: number) => {
      const p = phys.current;
      const delta = wrapDelta(targetIdx - p.targetPos, total);
      p.targetPos += delta;
      p.velocity = 0;
      const cat = CATEGORIES[wrapIndex(targetIdx, total)];
      if (cat) {
        onSelectMode(cat.id === 'cat-lpk-special' ? 'special' : 'category', cat.slug);
      }
    },
    [total, onSelectMode]
  );

  // Step left or right by 1 category
  const stepOrbit = useCallback(
    (dir: -1 | 1) => {
      const p = phys.current;
      const nextTarget = Math.round(p.targetPos) + dir;
      p.targetPos = nextTarget;
      p.velocity = 0;
      const cat = CATEGORIES[wrapIndex(nextTarget, total)];
      if (cat) {
        onSelectMode(cat.id === 'cat-lpk-special' ? 'special' : 'category', cat.slug);
      }
    },
    [total, onSelectMode]
  );

  // Main 60fps floating + circular drag physics loop
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = (now - startTime) * 0.001;
      const p = phys.current;
      const stageWidth = stageRef.current?.clientWidth ?? 1280;
      const cardSpacing =
        stageWidth < 640 ? 285 : stageWidth < 1024 ? 355 : 415;

      if (!p.isDragging) {
        // Momentum inertia + gentle magnetic snap to nearest centered slot
        p.targetPos += p.velocity;
        p.velocity *= 0.89;
        if (Math.abs(p.velocity) < 0.004) {
          p.velocity = 0;
          const nearest = Math.round(p.targetPos);
          p.targetPos += (nearest - p.targetPos) * 0.11;
        }
      }

      const prevPos = p.currentPos;
      p.currentPos += (p.targetPos - p.currentPos) * (reducedMotion ? 0.3 : 0.11);
      const frameVel = p.currentPos - prevPos;

      // Update centered index state only when active center slot actually changes
      const nearestIdx = wrapIndex(Math.round(p.currentPos), total);
      if (nearestIdx !== p.lastReportedIndex) {
        p.lastReportedIndex = nearestIdx;
        setCenteredIndex(nearestIdx);
      }

      // Apply expressive spatial floating transforms directly to each category card
      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const rel = wrapDelta(i - p.currentPos, total);
        const absRel = Math.abs(rel);

        if (absRel > 3.6) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          el.style.transform = 'translate3d(-9999px, 0, 0)';
          continue;
        }

        const x = rel * cardSpacing;
        // Pronounced organic floating motion + graceful parabolic wing arc
        const floatY = reducedMotion
          ? 0
          : Math.sin(t * 1.65 + i * 1.35) * (absRel < 0.5 ? 14 : 24);
        const floatX = reducedMotion
          ? 0
          : Math.cos(t * 1.05 + i * 0.9) * (absRel < 0.5 ? 4 : 9);
        const arcY = absRel * absRel * 24;
        const y = floatY + arcY;

        // Expressive velocity banking + left/right wing tilt
        const velocityTilt = reducedMotion
          ? 0
          : Math.max(-11, Math.min(11, frameVel * -46));
        const wingTilt = rel * 7.2 + velocityTilt;

        const scale = Math.max(0.75, 1.06 - absRel * 0.145);
        const opacity = Math.max(0.24, 1 - absRel * 0.27);
        const zIndex = 30 - Math.round(absRel * 6);

        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = absRel < 2.6 ? 'auto' : 'none';
        el.style.transform = `translate3d(${(x + floatX).toFixed(2)}px, ${y.toFixed(
          2
        )}px, 0) rotate(${wingTilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      }

      // Smooth custom Drag / Explore cursor follow
      if (cursorRef.current) {
        p.cursorX += (p.cursorTargetX - p.cursorX) * 0.2;
        p.cursorY += (p.cursorTargetY - p.cursorY) * 0.2;
        cursorRef.current.style.transform = `translate3d(${p.cursorX.toFixed(
          1
        )}px, ${p.cursorY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [total]);

  // Horizontal trackpad / shift-wheel support
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (e: WheelEvent) => {
      const horizontalIntent = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!horizontalIntent) return;
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      phys.current.targetPos += delta * 0.0028;
      phys.current.velocity = delta * 0.00055;
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, []);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        stepOrbit(1);
      } else if (e.key === 'ArrowLeft') {
        stepOrbit(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepOrbit]);

  // Pointer / touch drag handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const p = phys.current;
    p.isDragging = true;
    p.pointerId = e.pointerId;
    p.startX = e.clientX;
    p.startY = e.clientY;
    p.lastX = e.clientX;
    p.dragDistance = 0;
    p.velocity = 0;
    p.lockAxis = e.pointerType === 'mouse' ? 'x' : null;
    p.didDrag = false;
    setCursorState((s) => ({ ...s, pressing: true }));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    const p = phys.current;
    if (stage && e.pointerType === 'mouse') {
      const rect = stage.getBoundingClientRect();
      p.cursorTargetX = e.clientX - rect.left;
      p.cursorTargetY = e.clientY - rect.top;
    }

    if (!p.isDragging || p.pointerId !== e.pointerId) return;

    const dxTotal = e.clientX - p.startX;
    const dyTotal = e.clientY - p.startY;
    if (!p.lockAxis && (Math.abs(dxTotal) > 6 || Math.abs(dyTotal) > 6)) {
      p.lockAxis = Math.abs(dxTotal) >= Math.abs(dyTotal) ? 'x' : 'y';
    }
    if (p.lockAxis === 'y') {
      p.isDragging = false;
      return;
    }

    const dx = e.clientX - p.lastX;
    p.lastX = e.clientX;
    p.dragDistance += Math.abs(dx);
    if (p.dragDistance > 6) {
      p.didDrag = true;
    }

    const dragSensitivity = (stage?.clientWidth ?? 1200) < 640 ? 0.0046 : 0.0034;
    p.targetPos -= dx * dragSensitivity;
    p.velocity = -dx * dragSensitivity * 0.45;
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = phys.current;
    if (p.pointerId !== e.pointerId) return;
    p.isDragging = false;
    p.pointerId = -1;
    p.lockAxis = null;
    setCursorState((s) => ({ ...s, pressing: false }));
  };

  const handleCategoryCardClick = (index: number, cat: Category) => {
    if (phys.current.didDrag) {
      phys.current.didDrag = false;
      return;
    }
    if (index === centeredIndex) {
      // Clicking the centered spotlight category glides gently to its live floating prompts
      promptDeckRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      glideToCategoryIndex(index);
    }
  };

  // Horizontal drag support for the synchronized prompt deck strip
  const promptTrackRef = useRef<HTMLDivElement | null>(null);
  const deckDrag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const onDeckPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const el = promptTrackRef.current;
    if (!el) return;
    deckDrag.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const onDeckPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!deckDrag.current.active || !promptTrackRef.current) return;
    const dx = e.clientX - deckDrag.current.startX;
    if (Math.abs(dx) > 6) deckDrag.current.moved = true;
    promptTrackRef.current.scrollLeft = deckDrag.current.scrollLeft - dx * 1.2;
  };

  const onDeckPointerUp = () => {
    deckDrag.current.active = false;
  };

  const handlePromptOpenGuard = (prompt: Prompt) => {
    if (deckDrag.current.moved) {
      deckDrag.current.moved = false;
      return;
    }
    onOpenPrompt(prompt);
  };

  return (
    <div className="bg-[#101010]">
      {/* SECTION 1: FULL-VIEWPORT CENTERED FLOATING CATEGORY UNIVERSE (Aanstekelijk Reference Hero) */}
      <section
        aria-label="Floating Prompt Universe"
        className="relative flex min-h-[calc(100vh-118px)] flex-col justify-between overflow-hidden pt-8 pb-8"
      >
        {/* Centered Oversized Editorial Typography (Dynamic on Drag!) */}
        <div className="relative z-20 mx-auto w-full max-w-4xl px-6 text-center">
          <div className="flex items-center justify-center gap-2.5 text-xs text-[#A0A0A0]">
            <span className="font-mono text-[#C5FF45] tabular-nums">
              {centeredCategory.indexLabel} / {String(total).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {activePrompts.length}{' '}
              {activePrompts.length === 1 ? 'Curated Prompt' : 'Curated Prompts'}
            </span>
            <span aria-hidden="true">·</span>
            <span>Drag left or right</span>
          </div>

          <div className="relative mt-2.5 min-h-[64px] overflow-hidden sm:min-h-[88px]">
            <AnimatePresence mode="wait">
              <motion.h1
                key={centeredCategory.id}
                initial={{ y: 42, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -38, opacity: 0 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]"
              >
                {centeredCategory.title}
              </motion.h1>
            </AnimatePresence>
          </div>

          <div className="relative mx-auto mt-2.5 max-w-xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={`${centeredCategory.id}-desc`}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm leading-relaxed text-[#A0A0A0] sm:text-[15px]"
              >
                {centeredCategory.description}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Centered Infinite Left-Center-Right Floating Stage */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') {
              setCursorState((s) => ({ ...s, visible: true }));
            }
          }}
          onPointerLeave={(e) => {
            handlePointerEnd(e);
            setCursorState((s) => ({ ...s, visible: false, pressing: false }));
          }}
          className="relative my-3 flex h-[430px] w-full cursor-grab items-center justify-center overflow-hidden select-none active:cursor-grabbing sm:h-[490px] touch-pan-y"
        >
          {/* Floating Interactive Cursor Badge (Desktop Only) */}
          <div
            ref={cursorRef}
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 left-0 z-40 hidden h-20 w-20 items-center justify-center rounded-full border text-xs font-semibold tracking-wide transition-opacity duration-200 md:flex ${
              cursorState.visible ? 'opacity-100' : 'opacity-0'
            } ${
              cursorState.pressing
                ? 'scale-90 border-[#C5FF45] bg-[#C5FF45] text-[#101010]'
                : cursorState.label === 'Explore'
                ? 'border-[#C5FF45] bg-[#C5FF45]/95 text-[#101010]'
                : 'border-white/30 bg-[#101010]/85 text-white backdrop-blur-md'
            }`}
          >
            {cursorState.pressing ? 'Slide' : cursorState.label}
          </div>

          {/* Floating Category Cards Positioned Dynamically Around Dead-Center */}
          {CATEGORIES.map((category, idx) => {
            const isCenter = idx === centeredIndex;
            const isSpecial = category.id === 'cat-lpk-special';
            const promptCount = getPromptCountForCategory(category.id);
            const hasPhoto = Boolean(category.coverImage) && !imageErrors[category.id];

            return (
              <div
                key={category.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="will-change-transform absolute top-1/2 left-1/2 -mt-[175px] -ml-[145px] h-[350px] w-[290px] sm:-mt-[205px] sm:-ml-[180px] sm:h-[410px] sm:w-[360px]"
              >
                <button
                  type="button"
                  onMouseEnter={() =>
                    setCursorState((s) => ({
                      ...s,
                      label: isCenter ? 'Explore' : 'Drag',
                    }))
                  }
                  onMouseLeave={() =>
                    setCursorState((s) => ({ ...s, label: 'Drag' }))
                  }
                  onClick={() => handleCategoryCardClick(idx, category)}
                  className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border text-left transition-colors duration-300 cursor-pointer ${
                    isCenter
                      ? 'border-[#C5FF45] bg-[#161616] shadow-[0_32px_90px_rgba(0,0,0,0.75)]'
                      : 'border-[#2E2E2E] bg-[#171717] hover:border-white/40'
                  }`}
                >
                  {hasPhoto ? (
                    <>
                      <img
                        src={category.coverImage}
                        alt={category.title}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        loading={idx < 4 || idx > total - 3 ? 'eager' : 'lazy'}
                        onError={() =>
                          setImageErrors((prev) => ({ ...prev, [category.id]: true }))
                        }
                        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                          isCenter
                            ? 'opacity-80 scale-[1.02] group-hover:scale-105'
                            : 'opacity-45 grayscale-[30%]'
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/55 to-[#101010]/20"
                      />
                    </>
                  ) : (
                    <div className="pointer-events-none absolute inset-0 bg-[#151515]">
                      <PosterMotifArtwork
                        motif={category.posterMotif}
                        accent={isCenter || isSpecial}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#101010]/95 via-transparent to-[#101010]/25"
                      />
                    </div>
                  )}

                  {/* Card Top Bar */}
                  <div className="relative z-10 flex items-center justify-between p-6">
                    <div className="flex items-center gap-2 text-xs">
                      <span
                        className={`font-mono tabular-nums ${
                          isCenter || isSpecial ? 'text-[#C5FF45]' : 'text-[#A0A0A0]'
                        }`}
                      >
                        {category.indexLabel}
                      </span>
                      <span aria-hidden="true" className="text-[#505050]">
                        /
                      </span>
                      <span className="text-white/85">
                        {isSpecial ? 'Signature Collection' : `${promptCount} Prompts`}
                      </span>
                    </div>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                        isCenter
                          ? 'border-[#C5FF45] bg-[#C5FF45] text-[#101010]'
                          : 'border-white/15 bg-[#101010]/60 text-white'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Official LPK Stitched Collage Stamp on LPK Special Card */}
                  {isSpecial && (
                    <div className="relative z-10 px-6">
                      <div className="inline-flex items-center gap-3">
                        <LPKLogoBadge size="md" tilted={false} className="-rotate-2" />
                        <span className="rounded bg-[#F5F4F0] px-2 py-0.5 font-mono text-[11px] font-medium text-[#101010] rotate-1 shadow-sm">
                          Curated Edition
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Oversized Architectural Index for Poster Cards */}
                  {!hasPhoto && !isSpecial && (
                    <div className="relative z-10 px-6">
                      <span
                        className={`block font-display text-6xl font-extrabold leading-none tracking-tight ${
                          isCenter ? 'text-[#C5FF45]/18' : 'text-white/10'
                        }`}
                      >
                        {category.indexLabel}
                      </span>
                    </div>
                  )}

                  {/* Card Footer */}
                  <div className="relative z-10 p-6 pt-3">
                    <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                      {category.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#C2C2C2] sm:text-sm">
                      {category.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-white/12 pt-3 text-xs">
                      <span className="text-[#A0A0A0]">
                        {isCenter ? 'Centered Orbit' : 'Slide to Focus'}
                      </span>
                      <span
                        className={`font-medium ${
                          isCenter ? 'text-[#C5FF45]' : 'text-white'
                        }`}
                      >
                        {isCenter ? `Explore ${promptCount} Prompts ↓` : 'Bring to Center'}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Spatial Controls: Orbit Switcher + Left/Right Controls + Scroll Down Cue */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10">
          <div className="flex flex-col gap-4 border-t border-[#232323] pt-5">
            {/* Quick 17-Orbit Selector Rail */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => stepOrbit(-1)}
                  aria-label="Slide left to previous category"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2E2E2E] bg-[#161616] text-white transition-colors hover:border-[#C5FF45] hover:text-[#C5FF45] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepOrbit(1)}
                  aria-label="Slide right to next category"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2E2E2E] bg-[#161616] text-white transition-colors hover:border-[#C5FF45] hover:text-[#C5FF45] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto pb-0.5">
                {CATEGORIES.map((cat, idx) => {
                  const selected = idx === centeredIndex;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => glideToCategoryIndex(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? 'bg-[#C5FF45] text-[#101010]'
                          : 'bg-[#181818] text-[#A0A0A0] hover:bg-[#232323] hover:text-white'
                      }`}
                    >
                      <span className="mr-1.5 font-mono text-[11px] opacity-70 tabular-nums">
                        {cat.indexLabel}
                      </span>
                      {cat.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subtle Drag Cue & Scroll Down Invitation */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#A0A0A0]">
              <div className="flex items-center gap-2">
                <MoveHorizontal className="h-3.5 w-3.5 text-[#C5FF45]" />
                <span>Drag left or right — LPK Special starts in center</span>
              </div>

              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={onScrollToNiches}
                  className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#C5FF45] whitespace-nowrap cursor-pointer"
                >
                  <span>Scroll down for 6 LPK Niches & Community</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#C5FF45]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: LIVE SYNCHRONIZED FLOATING PROMPTS FOR THE CENTERED CATEGORY */}
      <section
        ref={promptDeckRef}
        aria-label={`${centeredCategory.title} Prompts`}
        className="border-t border-[#222222] bg-[#121212] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#C5FF45]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  Active Orbit · {centeredCategory.indexLabel} {centeredCategory.title}
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.h2
                  key={`${centeredCategory.id}-deck-title`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                >
                  {centeredCategory.id === 'cat-lpk-special'
                    ? 'LPK Special — Flagship Prompts'
                    : `${centeredCategory.title} Prompts`}
                </motion.h2>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-4">
              {centeredCategory.id !== 'cat-lpk-special' && (
                <button
                  type="button"
                  onClick={() => glideToCategoryIndex(0)}
                  className="text-xs font-medium text-[#A0A0A0] transition-colors hover:text-[#C5FF45] whitespace-nowrap cursor-pointer"
                >
                  Return to LPK Special
                </button>
              )}
              <button
                type="button"
                onClick={onOpenSearch}
                className="rounded-full border border-[#303030] bg-[#191919] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#C5FF45] hover:text-[#C5FF45] whitespace-nowrap cursor-pointer"
              >
                Search all 40 prompts
              </button>
            </div>
          </div>
        </div>

        {/* Draggable Floating Prompts Constellation */}
        <div
          ref={promptTrackRef}
          onPointerDown={onDeckPointerDown}
          onPointerMove={onDeckPointerMove}
          onPointerUp={onDeckPointerUp}
          onPointerLeave={onDeckPointerUp}
          className="no-scrollbar mt-4 flex cursor-grab overflow-x-auto px-6 py-12 active:cursor-grabbing sm:px-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${centeredCategory.id}-prompts`}
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto flex items-center gap-8 sm:gap-10"
            >
              {activePrompts.map((prompt, idx) => (
                <FloatingPromptCard
                  key={prompt.id}
                  prompt={prompt}
                  index={idx}
                  onOpen={handlePromptOpenGuard}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
