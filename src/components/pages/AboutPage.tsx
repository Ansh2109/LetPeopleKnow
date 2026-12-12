import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { ALL_PROMPTS, getPromptCountForCategory } from '../../data/prompts';
import { SITE_CONFIG } from '../../config/site';
import { CommunityBand } from '../community/CommunityBand';
import { LetPeopleKnowWordmark } from '../brand/LPKBrandMark';

interface AboutPageProps {
  onSelectCategory: (categorySlug: string) => void;
  onNavigateUniverse: (mode?: 'special' | 'all-categories') => void;
}

export function AboutPage({ onSelectCategory, onNavigateUniverse }: AboutPageProps) {
  return (
    <div className="bg-[#101010]">
      {/* Split Editorial Hero */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-[#C5FF45]">About</p>
              <div className="mt-3 text-3xl sm:text-4xl">
                <LetPeopleKnowWordmark size="hero" />
              </div>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl">
                {SITE_CONFIG.vision}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B8B8B8] sm:text-lg">
                Let People Know is a creative community and knowledge platform exploring AI,
                technology, digital creativity, and the tools shaping the future. Every piece
                stitched into our logo—AI &amp; Tech, Finance, Facts &amp; Awareness, Research
                Case Studies, curious minds, and Brand Strategy—lives inside our interactive
                universe.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateUniverse('special')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C5FF45] px-5 py-3 text-sm font-semibold text-[#101010] transition-transform hover:scale-[1.01] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore LPK Special</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateUniverse('all-categories')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#303030] bg-[#191919] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#C5FF45] hover:text-[#C5FF45] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Browse All 17 Orbits</span>
              </button>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#2C2C2C] bg-[#F5F4F0] p-8 lg:col-span-5">
            <img
              src={SITE_CONFIG.logoUrl}
              alt="Official Let People Know LPK stitched-collage logo"
              referrerPolicy="no-referrer"
              className="max-h-[380px] w-full object-contain"
            />
            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#101010]/75">
              <span>AI &amp; Tech</span>
              <span>·</span>
              <span>Finance</span>
              <span>·</span>
              <span>Facts</span>
              <span>·</span>
              <span>Research</span>
              <span>·</span>
              <span>Brand</span>
            </div>
          </div>
        </div>

        {/* Full-Width Key Platform Facts Row (Placed below hero split) */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-y border-[#242424] py-8 sm:grid-cols-4">
          <div>
            <div className="font-display text-3xl font-extrabold text-white tabular-nums sm:text-4xl">
              {CATEGORIES.length}
            </div>
            <div className="mt-1 text-xs text-[#A0A0A0]">Curated Prompt Niches</div>
          </div>
          <div>
            <div className="font-display text-3xl font-extrabold text-[#C5FF45] tabular-nums sm:text-4xl">
              08
            </div>
            <div className="mt-1 text-xs text-[#A0A0A0]">LPK Special Master Systems</div>
          </div>
          <div>
            <div className="font-display text-3xl font-extrabold text-white tabular-nums sm:text-4xl">
              {ALL_PROMPTS.length}
            </div>
            <div className="mt-1 text-xs text-[#A0A0A0]">Ready-to-Launch Prompts</div>
          </div>
          <div>
            <div className="font-display text-3xl font-extrabold text-white tabular-nums sm:text-4xl">
              02
            </div>
            <div className="mt-1 text-xs text-[#A0A0A0]">Clicks to ChatGPT or Claude</div>
          </div>
        </div>
      </section>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#222222] bg-[#141414] py-4"
      >
        <div className="lpk-marquee-track flex w-max items-center gap-8 whitespace-nowrap font-display text-sm font-medium tracking-wide text-[#A0A0A0]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8">
              <span>Curated AI Prompts</span>
              <span className="text-[#C5FF45]">·</span>
              <span>Creative Workflows</span>
              <span className="text-[#C5FF45]">·</span>
              <span>LPK Special Systems</span>
              <span className="text-[#C5FF45]">·</span>
              <span>Visual Art Direction</span>
              <span className="text-[#C5FF45]">·</span>
              <span>Automation & Agents</span>
              <span className="text-[#C5FF45]">·</span>
              <span>Community Knowledge</span>
              <span className="text-[#C5FF45]">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Three Pillars: Mission, Vision, What LPK Does */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-[#282828] bg-[#161616] p-8">
            <span className="font-mono text-xs text-[#C5FF45]">01.</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-white">Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B5B5B5]">
              Make powerful AI workflows, creative direction, and technical knowledge easy
              to understand, explore, and immediately use — regardless of whether you are
              experimenting for the first time or shipping production systems.
            </p>
          </div>

          <div className="rounded-2xl border border-[#282828] bg-[#161616] p-8">
            <span className="font-mono text-xs text-[#C5FF45]">02.</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-white">Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B5B5B5]">
              Build a living creative playground where taste meets utility. Instead of
              endless static prompt dumps, every prompt inside LPK is curated with structure,
              visual references, and real-world output context.
            </p>
          </div>

          <div className="rounded-2xl border border-[#282828] bg-[#161616] p-8">
            <span className="font-mono text-xs text-[#C5FF45]">03.</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-white">
              What LPK Does
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B5B5B5]">
              Our collective tests, distills, and publishes workflows spanning AI imagery,
              cinematic video, branding, coding, websites, agents, and productivity — shared
              openly through this interactive universe, Instagram, and our WhatsApp Community.
            </p>
          </div>
        </div>
      </section>

      {/* Complete Interactive 17-Category Index */}
      <section className="mx-auto max-w-[1440px] px-6 pb-24 sm:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#252525] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#C5FF45]">Complete Taxonomy</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              All 17 Categories & Niches
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A0A0A0]">
            Select any discipline below to jump directly into its floating prompt orbit.
          </p>
        </div>

        <div className="divide-y divide-[#232323]">
          {CATEGORIES.map((category) => {
            const count = getPromptCountForCategory(category.id);
            const isSpecial = category.id === 'cat-lpk-special';
            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  isSpecial
                    ? onNavigateUniverse('special')
                    : onSelectCategory(category.slug)
                }
                className="group flex w-full flex-col justify-between gap-3 py-5 text-left transition-colors hover:bg-[#161616] sm:flex-row sm:items-center sm:px-4 cursor-pointer"
              >
                <div className="flex items-baseline gap-4 sm:w-1/3">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSpecial ? 'text-[#C5FF45]' : 'text-[#777777]'
                    }`}
                  >
                    {category.indexLabel}
                  </span>
                  <span className="font-display text-xl font-bold text-white group-hover:text-[#C5FF45]">
                    {category.title}
                  </span>
                </div>

                <p className="text-sm text-[#A0A0A0] sm:w-1/2">{category.description}</p>

                <div className="flex items-center justify-between gap-4 sm:w-1/6 sm:justify-end">
                  <span className="font-mono text-xs text-[#A0A0A0] tabular-nums">
                    {count} {count === 1 ? 'prompt' : 'prompts'}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A0A0A0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5FF45]" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <CommunityBand />
    </div>
  );
}
