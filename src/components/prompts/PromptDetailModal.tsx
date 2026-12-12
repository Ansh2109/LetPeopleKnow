import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Film,
  Image as ImageIcon,
  Info,
  X,
} from 'lucide-react';
import { Prompt, ReferenceMedia } from '../../types';
import { CATEGORY_BY_ID } from '../../data/categories';
import { getRelatedPrompts } from '../../data/prompts';
import {
  copyPrompt,
  getChatGPTShareUrl,
  getClaudeShareUrl,
  hasBinaryReferenceMedia,
  prepareAIShare,
} from '../../lib/share';

interface PromptDetailModalProps {
  prompt: Prompt | null;
  onClose: () => void;
  onSelectPrompt: (prompt: Prompt) => void;
  onSelectCategory: (categorySlug: string) => void;
}

export function PromptDetailModal({
  prompt,
  onClose,
  onSelectPrompt,
  onSelectCategory,
}: PromptDetailModalProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [shareNotice, setShareNotice] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const category = prompt ? CATEGORY_BY_ID[prompt.categoryId] : null;
  const relatedPrompts = useMemo(
    () => (prompt ? getRelatedPrompts(prompt, 3) : []),
    [prompt]
  );

  const visualMedia: ReferenceMedia[] = useMemo(() => {
    if (!prompt) return [];
    return prompt.referenceMedia.filter(
      (m) => m.type === 'image' || m.type === 'video' || m.type === 'output'
    );
  }, [prompt]);

  const externalLinks: ReferenceMedia[] = useMemo(() => {
    if (!prompt) return [];
    return prompt.referenceMedia.filter((m) => m.type === 'link');
  }, [prompt]);

  const chatGptLink = useMemo(
    () => (prompt ? getChatGPTShareUrl(prompt) : { url: '', truncated: false }),
    [prompt]
  );
  const claudeLink = useMemo(
    () => (prompt ? getClaudeShareUrl(prompt) : { url: '', truncated: false }),
    [prompt]
  );

  useEffect(() => {
    setCopyState('idle');
    setShareNotice(null);
    setLightboxIndex(null);
  }, [prompt?.id]);

  // Lock body scroll & wire keyboard ESC / Lightbox arrows
  useEffect(() => {
    if (!prompt) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      } else if (lightboxIndex !== null && visualMedia.length > 1) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % visualMedia.length
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + visualMedia.length) % visualMedia.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [prompt, lightboxIndex, visualMedia.length, onClose]);

  const handleCopy = async () => {
    if (!prompt) return;
    const ok = await copyPrompt(prompt);
    setCopyState(ok ? 'copied' : 'error');
    window.setTimeout(() => setCopyState('idle'), 2400);
  };

  const handleAIShareClick = async (platform: 'chatgpt' | 'claude') => {
    if (!prompt) return;
    const result = await prepareAIShare(platform, prompt);
    const label = platform === 'chatgpt' ? 'ChatGPT' : 'Claude';

    const notes: string[] = [];
    if (result.truncatedForUrl && result.copiedFullToClipboard) {
      notes.push(`Prompt was long for URL prefill — full text also copied to clipboard for ${label}.`);
    }
    if (result.requiresManualMediaUpload) {
      notes.push(
        `Reference images/videos are not transferred automatically via URL — upload them manually inside ${label} if needed.`
      );
    }
    if (notes.length > 0) {
      setShareNotice(notes.join(' '));
    }
  };

  const activeLightboxItem =
    lightboxIndex !== null ? visualMedia[lightboxIndex] ?? null : null;

  return (
    <AnimatePresence>
      {prompt && (
        <motion.div
          key="prompt-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-40 flex justify-end bg-black/80 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="prompt-studio-title"
        >
          <motion.article
            key={prompt.id}
            initial={{ x: '6%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '4%', opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full w-full max-w-4xl overflow-y-auto border-l border-[#2B2B2B] bg-[#101010] px-6 py-8 sm:px-12 sm:py-10"
          >
            {/* Top Navigation Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#252525] pb-5">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#A0A0A0] transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Universe</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close prompt studio"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#303030] bg-[#191919] text-white transition-colors hover:border-[#C5FF45] hover:text-[#C5FF45] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Editorial Header & Unboxed Metadata */}
            <header className="mt-8">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A0A0A0]">
                {prompt.isSpecial && (
                  <>
                    <span className="font-medium text-[#C5FF45]">LPK Special</span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                {category && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(category.slug);
                      onClose();
                    }}
                    className="text-white/90 underline-offset-4 hover:text-[#C5FF45] hover:underline cursor-pointer"
                  >
                    {category.title}
                  </button>
                )}
                <span aria-hidden="true">·</span>
                <span>
                  Curated by {prompt.author.name} ({prompt.author.role})
                </span>
              </div>

              <h2
                id="prompt-studio-title"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl"
              >
                {prompt.title}
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B8B8B8]">
                {prompt.shortDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A0A0A0]">
                <span className="text-white/70">Recommended AI Platforms:</span>
                <span>{prompt.recommendedTools.join(' · ')}</span>
              </div>
            </header>

            {/* Primary Prompt Action Bar: Copy / ChatGPT / Claude */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-y border-[#252525] py-5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C5FF45] px-5 py-2.5 text-sm font-semibold text-[#101010] transition-transform hover:scale-[1.01] active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied to Clipboard</span>
                  </>
                ) : copyState === 'error' ? (
                  <span>Copy Failed — Select Manually</span>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Prompt</span>
                  </>
                )}
              </button>

              <a
                href={chatGptLink.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleAIShareClick('chatgpt')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#343434] bg-[#191919] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#C5FF45] hover:text-[#C5FF45] whitespace-nowrap shrink-0"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494z" />
                </svg>
                <span>Open with ChatGPT</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>

              <a
                href={claudeLink.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleAIShareClick('claude')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#343434] bg-[#191919] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#C5FF45] hover:text-[#C5FF45] whitespace-nowrap shrink-0"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M12 2.5 14.3 9l6.7 2.3-6.7 2.3L12 20.5 9.7 13.6 3 11.3 9.7 9 12 2.5Z" />
                </svg>
                <span>Open with Claude</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>

            {/* Transparent Notice for Reference Media Manual Upload or Long Prompt Copy */}
            {(shareNotice || hasBinaryReferenceMedia(prompt)) && (
              <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#2C2C2C] bg-[#161616] px-4 py-3 text-xs leading-relaxed text-[#B5B5B5]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C5FF45]" />
                <p>
                  {shareNotice ??
                    'This prompt includes reference imagery or video below. ChatGPT and Claude URLs prefill the prompt text and reference links; upload any visual files manually inside your AI workspace.'}
                </p>
              </div>
            )}

            {/* Complete Prompt Body */}
            <section className="mt-8" aria-label="Complete prompt text">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-lg font-semibold text-white">
                  Complete Prompt
                </h3>
                <span className="font-mono text-xs text-[#A0A0A0] tabular-nums">
                  {prompt.promptText.split(/\s+/).length} words
                </span>
              </div>

              <div className="mt-3 overflow-hidden rounded-2xl border border-[#2C2C2C] bg-[#141414]">
                <pre className="overflow-x-auto whitespace-pre-wrap p-6 font-mono text-[13px] leading-relaxed text-[#EAEAEA] sm:p-7 sm:text-sm">
                  {prompt.promptText}
                </pre>
              </div>
            </section>

            {/* Example Output Section */}
            <section className="mt-10" aria-label="Example output">
              <h3 className="font-display text-lg font-semibold text-white">
                Example Output
              </h3>
              <div className="mt-3 rounded-2xl border border-[#2A2A2A] bg-[#191919] p-6">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#D2D2D2]">
                  {prompt.exampleOutput}
                </pre>
              </div>
            </section>

            {/* Dedicated Reference Media Viewer */}
            {(visualMedia.length > 0 || externalLinks.length > 0) && (
              <section className="mt-10" aria-label="Reference media">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold text-white">
                    Reference Media & Links
                  </h3>
                  <span className="text-xs text-[#A0A0A0] tabular-nums">
                    {prompt.referenceMedia.length}{' '}
                    {prompt.referenceMedia.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {visualMedia.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {visualMedia.map((media, idx) => (
                      <div
                        key={media.id}
                        className="group overflow-hidden rounded-2xl border border-[#2C2C2C] bg-[#161616]"
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="relative block aspect-[4/3] w-full overflow-hidden bg-[#121212] text-left cursor-pointer"
                        >
                          {media.type === 'video' ? (
                            <video
                              src={media.url}
                              poster={media.posterUrl}
                              muted
                              loop
                              playsInline
                              autoPlay
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <img
                              src={media.url}
                              alt={media.title}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          )}
                          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3 text-xs text-white">
                            <span className="inline-flex items-center gap-1.5 font-medium">
                              {media.type === 'video' ? (
                                <Film className="h-3.5 w-3.5 text-[#C5FF45]" />
                              ) : (
                                <ImageIcon className="h-3.5 w-3.5 text-[#C5FF45]" />
                              )}
                              {media.type === 'video'
                                ? 'Play Reference Video'
                                : media.type === 'output'
                                ? 'Inspect Example Frame'
                                : 'Inspect Reference'}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#C5FF45]" />
                          </div>
                        </button>
                        <div className="p-4">
                          <h4 className="font-display text-sm font-semibold text-white">
                            {media.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#A0A0A0]">
                            {media.caption}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {externalLinks.length > 0 && (
                  <div className="mt-4 divide-y divide-[#252525] rounded-2xl border border-[#2C2C2C] bg-[#161616]">
                    {externalLinks.map((link) => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#1E1E1E]"
                      >
                        <div>
                          <div className="text-sm font-medium text-white">
                            {link.title}
                          </div>
                          <p className="mt-0.5 text-xs text-[#A0A0A0]">
                            {link.caption}
                          </p>
                        </div>
                        <ExternalLink className="h-4 w-4 shrink-0 text-[#C5FF45]" />
                      </a>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Related Prompts */}
            {relatedPrompts.length > 0 && (
              <section
                className="mt-12 border-t border-[#252525] pt-8"
                aria-label="Related prompts"
              >
                <h3 className="font-display text-lg font-semibold text-white">
                  Related Prompts
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {relatedPrompts.map((rel) => {
                    const relCat = CATEGORY_BY_ID[rel.categoryId];
                    return (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => onSelectPrompt(rel)}
                        className="group flex flex-col justify-between rounded-xl border border-[#2C2C2C] bg-[#161616] p-4 text-left transition-colors hover:border-[#C5FF45]/70 cursor-pointer"
                      >
                        <div>
                          <div className="text-[11px] text-[#A0A0A0]">
                            {rel.isSpecial ? 'LPK Special' : relCat?.shortLabel}
                          </div>
                          <div className="mt-1.5 font-display text-base font-bold leading-snug text-white group-hover:text-[#C5FF45]">
                            {rel.title}
                          </div>
                        </div>
                        <div className="mt-4 flex items-center justify-between text-xs text-[#A0A0A0]">
                          <span>{rel.recommendedTools[0]}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5FF45]" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </motion.article>

          {/* Dedicated Fullscreen Reference Media Lightbox */}
          <AnimatePresence>
            {activeLightboxItem && (
              <motion.div
                key="media-lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-6 sm:p-10"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setLightboxIndex(null);
                }}
              >
                <div className="mb-4 flex w-full max-w-5xl items-center justify-between gap-4">
                  <div className="text-xs text-[#A0A0A0]">
                    <span className="font-medium text-white">
                      {activeLightboxItem.title}
                    </span>
                    <span className="mx-2">·</span>
                    <span className="font-mono tabular-nums">
                      {(lightboxIndex ?? 0) + 1} / {visualMedia.length}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close media viewer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#191919] text-white hover:border-[#C5FF45] hover:text-[#C5FF45] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="relative flex max-h-[74vh] w-full max-w-5xl items-center justify-center overflow-hidden rounded-2xl border border-[#2C2C2C] bg-[#101010]">
                  {activeLightboxItem.type === 'video' ? (
                    <video
                      src={activeLightboxItem.url}
                      poster={activeLightboxItem.posterUrl}
                      controls
                      autoPlay
                      playsInline
                      className="max-h-[74vh] w-full object-contain"
                    />
                  ) : (
                    <img
                      src={activeLightboxItem.url}
                      alt={activeLightboxItem.title}
                      referrerPolicy="no-referrer"
                      className="max-h-[74vh] w-full object-contain"
                    />
                  )}
                </div>

                <div className="mt-4 flex w-full max-w-5xl items-center justify-between gap-4">
                  <p className="max-w-2xl text-sm text-[#B8B8B8]">
                    {activeLightboxItem.caption}
                  </p>
                  {visualMedia.length > 1 && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((prev) =>
                            prev === null
                              ? 0
                              : (prev - 1 + visualMedia.length) % visualMedia.length
                          )
                        }
                        aria-label="Previous reference"
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303030] bg-[#191919] text-white hover:border-[#C5FF45] hover:text-[#C5FF45] cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((prev) =>
                            prev === null ? 0 : (prev + 1) % visualMedia.length
                          )
                        }
                        aria-label="Next reference"
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303030] bg-[#191919] text-white hover:border-[#C5FF45] hover:text-[#C5FF45] cursor-pointer"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
