import { useState } from 'react';
import { ArrowUpRight, Film } from 'lucide-react';
import { Category, Prompt } from '../../types';
import { CATEGORY_BY_ID } from '../../data/categories';
import { PosterMotifArtwork } from './PosterMotifArtwork';

interface FloatingPromptCardProps {
  prompt: Prompt;
  index: number;
  onOpen: (prompt: Prompt) => void;
}

const SIZE_CLASSES: Record<Prompt['cardSize'], string> = {
  wide: 'w-[310px] sm:w-[390px] h-[340px] sm:h-[370px]',
  tall: 'w-[280px] sm:w-[320px] h-[410px] sm:h-[450px]',
  square: 'w-[290px] sm:w-[345px] h-[350px] sm:h-[385px]',
  editorial: 'w-[305px] sm:w-[375px] h-[390px] sm:h-[420px]',
};

const FLOAT_CLASSES = ['lpk-float-a', 'lpk-float-b', 'lpk-float-c'];

export function FloatingPromptCard({ prompt, index, onOpen }: FloatingPromptCardProps) {
  const [imageError, setImageError] = useState(false);
  const category = CATEGORY_BY_ID[prompt.categoryId];
  const hasPhoto = prompt.visualStyle === 'editorial-photo' && Boolean(prompt.previewImage) && !imageError;
  const hasVideoRef = prompt.referenceMedia.some((m) => m.type === 'video');
  const floatClass = FLOAT_CLASSES[index % FLOAT_CLASSES.length];
  const floatDelay = `${(index % 5) * -1.15}s`;

  return (
    <div
      className="shrink-0 select-none"
      style={{
        transform: `translate3d(0, ${prompt.verticalOffsetPx}px, 0) rotate(${prompt.rotationDeg}deg)`,
      }}
    >
      <div className={floatClass} style={{ animationDelay: floatDelay }}>
        <button
          type="button"
          onClick={() => onOpen(prompt)}
          className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border text-left transition-all duration-200 ease-out hover:scale-[1.035] hover:z-20 focus-visible:scale-[1.02] cursor-pointer ${
            SIZE_CLASSES[prompt.cardSize]
          } ${
            prompt.isSpecial
              ? 'border-[#383838] bg-[#161616] hover:border-[#C5FF45]/70'
              : 'border-[#2D2D2D] bg-[#191919] hover:border-white/40'
          }`}
        >
          {/* Visual Layer: Bespoke Editorial Photo OR Minimalist Typographic Poster */}
          {hasPhoto ? (
            <>
              <img
                src={prompt.previewImage}
                alt={prompt.title}
                referrerPolicy="no-referrer"
                draggable={false}
                loading={index < 3 ? 'eager' : 'lazy'}
                onError={() => setImageError(true)}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/60 to-[#101010]/20"
              />
            </>
          ) : (
            <div className="pointer-events-none absolute inset-0 bg-[#171717]">
              <PosterMotifArtwork motif={prompt.posterMotif} accent={prompt.isSpecial} />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101010]/95 via-transparent to-[#101010]/30"
              />
            </div>
          )}

          {/* Top Editorial Bar — Zero Pill Clutter */}
          <div className="relative z-10 flex items-start justify-between gap-4 p-6">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs tracking-wide">
              <span className="font-mono tabular-nums text-[#A0A0A0]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-[#505050]">
                /
              </span>
              <span
                className={`font-medium ${
                  prompt.isSpecial ? 'text-[#C5FF45]' : 'text-white/85'
                }`}
              >
                {prompt.isSpecial ? 'LPK Special' : category?.shortLabel ?? 'Prompt'}
              </span>
              {hasVideoRef && (
                <>
                  <span aria-hidden="true" className="text-[#505050]">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-white/75">
                    <Film className="h-3 w-3 text-[#C5FF45]" />
                    Video Ref
                  </span>
                </>
              )}
            </div>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#101010]/60 text-white backdrop-blur-sm transition-colors duration-200 group-hover:border-[#C5FF45] group-hover:bg-[#C5FF45] group-hover:text-[#101010]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          {/* Middle Typographic Accent for Poster-Style Cards */}
          {!hasPhoto && (
            <div className="relative z-10 px-6">
              <span className="block font-display text-5xl font-extrabold leading-none tracking-tight text-white/12 sm:text-6xl">
                {category?.indexLabel ?? 'LPK'}
              </span>
            </div>
          )}

          {/* Bottom Editorial Content */}
          <div className="relative z-10 p-6 pt-4">
            <h3 className="font-display text-2xl font-bold leading-[1.12] tracking-tight text-white sm:text-[1.7rem]">
              {prompt.title}
            </h3>
            <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#C4C4C4]">
              {prompt.shortDescription}
            </p>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/12 pt-3.5 text-xs text-[#A0A0A0]">
              <span className="truncate">
                {prompt.recommendedTools.slice(0, 3).join(' · ')}
              </span>
              <span className="font-medium text-white transition-colors group-hover:text-[#C5FF45] whitespace-nowrap shrink-0">
                Open Prompt
              </span>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}

interface FloatingCategoryCardProps {
  category: Category;
  promptCount: number;
  index: number;
  isActive?: boolean;
  onSelect: (category: Category) => void;
}

export function FloatingCategoryCard({
  category,
  promptCount,
  index,
  isActive = false,
  onSelect,
}: FloatingCategoryCardProps) {
  const [imageError, setImageError] = useState(false);
  const hasPhoto = Boolean(category.coverImage) && !imageError && index % 2 === 0;
  const isSpecial = category.id === 'cat-lpk-special';
  const rotations = [-2.2, 1.8, -1.4, 2.3, -1.9, 1.5];
  const offsets = [-22, 24, -14, 28, -26, 16];
  const sizes = [
    'w-[285px] sm:w-[335px] h-[340px] sm:h-[375px]',
    'w-[300px] sm:w-[360px] h-[310px] sm:h-[340px]',
    'w-[275px] sm:w-[315px] h-[370px] sm:h-[405px]',
  ];
  const floatClass = FLOAT_CLASSES[index % FLOAT_CLASSES.length];

  return (
    <div
      className="shrink-0 select-none"
      style={{
        transform: `translate3d(0, ${offsets[index % offsets.length]}px, 0) rotate(${
          rotations[index % rotations.length]
        }deg)`,
      }}
    >
      <div className={floatClass} style={{ animationDelay: `${(index % 4) * -1.3}s` }}>
        <button
          type="button"
          onClick={() => onSelect(category)}
          className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border text-left transition-all duration-200 ease-out hover:scale-[1.035] hover:z-20 cursor-pointer ${
            sizes[index % sizes.length]
          } ${
            isActive || isSpecial
              ? 'border-[#C5FF45]/75 bg-[#161616]'
              : 'border-[#303030] bg-[#191919] hover:border-[#C5FF45]/60'
          }`}
        >
          {hasPhoto ? (
            <>
              <img
                src={category.coverImage}
                alt={category.title}
                referrerPolicy="no-referrer"
                draggable={false}
                loading="lazy"
                onError={() => setImageError(true)}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/70 to-[#101010]/30"
              />
            </>
          ) : (
            <div className="pointer-events-none absolute inset-0 bg-[#171717]">
              <PosterMotifArtwork motif={category.posterMotif} accent={isSpecial || isActive} />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101010]/95 via-transparent to-[#101010]/20"
              />
            </div>
          )}

          <div className="relative z-10 flex items-center justify-between p-6">
            <span
              className={`font-mono text-xs tabular-nums ${
                isSpecial || isActive ? 'text-[#C5FF45]' : 'text-[#A0A0A0]'
              }`}
            >
              {category.indexLabel} · {promptCount} {promptCount === 1 ? 'prompt' : 'prompts'}
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#101010]/60 text-white transition-colors group-hover:border-[#C5FF45] group-hover:bg-[#C5FF45] group-hover:text-[#101010]">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="relative z-10 p-6 pt-2">
            <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
              {category.title}
            </h3>
            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#B5B5B5]">
              {category.description}
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
              <span className="text-[#A0A0A0]">
                {isSpecial ? 'Signature Collection' : 'Explore Category'}
              </span>
              <span className="font-medium text-white group-hover:text-[#C5FF45]">
                Enter Orbit
              </span>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
