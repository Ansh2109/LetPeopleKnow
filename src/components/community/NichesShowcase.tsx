import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Instagram, MessageCircle, Sparkles } from 'lucide-react';
import { LPK_NICHES } from '../../data/niches';
import { trackEvent } from '../../lib/analytics';
import { PosterMotifArtwork } from '../floating/PosterMotifArtwork';

interface NichesShowcaseProps {
  onSelectCategory: (categorySlug: string) => void;
  sectionId?: string;
}

/**
 * Full-page scroll-down showcase displaying LPK's 6 Official Niches & Community Groups:
 * 1. AI & Tech  2. Finance  3. Facts & Awareness  4. Case Studies  5. Game Glossary  6. Brand & Strategies
 * Each niche connects visitors to LPK's WhatsApp Community groups, Instagram, and curated prompts.
 */
export function NichesShowcase({ onSelectCategory, sectionId = 'lpk-niches' }: NichesShowcaseProps) {
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  return (
    <section
      id={sectionId}
      aria-label="LPK 6 Community Niches"
      className="relative border-t border-[#242424] bg-[#101010] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Editorial Section Intro */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#252525] pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 text-xs text-[#A0A0A0]">
              <span className="font-mono text-[#C5FF45]">06 Niches</span>
              <span aria-hidden="true">·</span>
              <span>WhatsApp Community Groups & Instagram</span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Six dedicated niches. One LPK community.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            Beyond the prompt universe, Let People Know® runs six focused knowledge and
            creator groups across WhatsApp Community and Instagram — pick your discipline
            and jump straight in.
          </p>
        </motion.div>

        {/* 6-Niche Editorial Asymmetric Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LPK_NICHES.map((niche, idx) => {
            const hasPhoto = Boolean(niche.coverImage) && !imgFailed[niche.id];

            return (
              <motion.article
                key={niche.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.52,
                  delay: (idx % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex min-h-[385px] flex-col justify-between overflow-hidden rounded-2xl border border-[#2C2C2C] bg-[#161616] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C5FF45]/75"
              >
                {/* Visual Backdrop: Editorial Photography or Architectural Poster Motif */}
                {hasPhoto ? (
                  <>
                    <img
                      src={niche.coverImage}
                      alt={niche.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setImgFailed((prev) => ({ ...prev, [niche.id]: true }))
                      }
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-32 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:opacity-42"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/82 to-[#101010]/45"
                    />
                  </>
                ) : (
                  <div className="pointer-events-none absolute inset-0 bg-[#151515]">
                    <PosterMotifArtwork motif={niche.posterMotif} accent={idx % 2 === 0} />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/70 to-transparent"
                    />
                  </div>
                )}

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono text-[#C5FF45] tabular-nums">
                      {niche.indexLabel}
                    </span>
                    <span aria-hidden="true" className="text-[#525252]">
                      /
                    </span>
                    <span className="text-[#C4C4C4]">{niche.subtitle}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('niche_click', {
                        niche: niche.slug,
                        action: 'prompts',
                      });
                      onSelectCategory(niche.linkedCategorySlug);
                    }}
                    aria-label={`Explore ${niche.title} prompts`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#101010]/70 text-white transition-colors hover:border-[#C5FF45] hover:bg-[#C5FF45] hover:text-[#101010] cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Middle Editorial Title & Description */}
                <div className="relative z-10 my-6">
                  <h3 className="font-display text-3xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#C5FF45]">
                    {niche.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#BFBFBF]">
                    {niche.description}
                  </p>
                  <p className="mt-4 text-xs text-[#959595]">
                    {niche.highlights.join(' · ')}
                  </p>
                </div>

                {/* Bottom Action Strip: WhatsApp Group + Instagram + Prompts */}
                <div className="relative z-10 flex flex-wrap items-center gap-2.5 border-t border-white/12 pt-4">
                  <a
                    href={niche.whatsappGroupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent('outbound_whatsapp', { niche: niche.slug });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C5FF45] px-3.5 py-2 text-xs font-semibold text-[#101010] transition-transform hover:scale-[1.02] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Group</span>
                  </a>

                  <a
                    href={niche.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent('outbound_instagram', { niche: niche.slug });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#343434] bg-[#141414]/90 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#C5FF45] hover:text-[#C5FF45] whitespace-nowrap shrink-0"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3 w-3 opacity-75" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
