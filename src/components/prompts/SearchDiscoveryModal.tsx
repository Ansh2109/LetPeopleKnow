import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, RotateCcw, Search, X } from 'lucide-react';
import { AITool, Prompt } from '../../types';
import { CATEGORIES, CATEGORY_BY_ID } from '../../data/categories';
import { ALL_AI_TOOLS, ALL_PROMPTS } from '../../data/prompts';
import { trackEvent } from '../../lib/analytics';

interface SearchDiscoveryModalProps {
  open: boolean;
  onClose: () => void;
  onSelectPrompt: (prompt: Prompt) => void;
  initialScope?: 'all' | 'special' | 'featured';
}

export function SearchDiscoveryModal({
  open,
  onClose,
  onSelectPrompt,
  initialScope = 'all',
}: SearchDiscoveryModalProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [scope, setScope] = useState<'all' | 'special' | 'featured'>(initialScope);
  const [selectedTool, setSelectedTool] = useState<AITool | 'all'>('all');

  useEffect(() => {
    if (open) {
      setScope(initialScope);
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open, initialScope]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const filteredPrompts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PROMPTS.filter((prompt) => {
      if (scope === 'special' && !prompt.isSpecial) return false;
      if (scope === 'featured' && !prompt.featured) return false;

      if (selectedCategoryId !== 'all') {
        if (selectedCategoryId === 'cat-lpk-special') {
          if (!prompt.isSpecial) return false;
        } else if (prompt.categoryId !== selectedCategoryId) {
          return false;
        }
      }

      if (selectedTool !== 'all' && !prompt.recommendedTools.includes(selectedTool)) {
        return false;
      }

      if (!q) return true;
      const cat = CATEGORY_BY_ID[prompt.categoryId];
      const searchable = [
        prompt.title,
        prompt.shortDescription,
        prompt.promptText,
        cat?.title ?? '',
        ...prompt.keywords,
        ...prompt.recommendedTools,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [query, selectedCategoryId, scope, selectedTool]);

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedCategoryId !== 'all' ||
    scope !== 'all' ||
    selectedTool !== 'all';

  const resetFilters = () => {
    setQuery('');
    setSelectedCategoryId('all');
    setScope('all');
    setSelectedTool('all');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="search-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-40 flex items-start justify-center bg-black/85 px-4 pt-12 pb-8 backdrop-blur-md sm:pt-16"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Search and filter prompts"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-h-[84vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#121212]"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-[#262626] px-5 py-4 sm:px-6">
              <Search className="h-5 w-5 shrink-0 text-[#C5FF45]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (e.target.value.trim().length > 2) {
                    trackEvent('search_query', { query: e.target.value.trim() });
                  }
                }}
                placeholder="Search prompts by title, category, workflow, or keyword..."
                className="w-full bg-transparent text-base text-white placeholder-[#767676] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs text-[#A0A0A0] hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#2C2C2C] text-[#A0A0A0] hover:border-white/40 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Interactive Filters Bar */}
            <div className="space-y-3 border-b border-[#242424] bg-[#161616] px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Collection Scope Filter */}
                <div className="inline-flex items-center gap-1 rounded-lg border border-[#2A2A2A] bg-[#101010] p-1">
                  {(
                    [
                      ['all', 'All Prompts'],
                      ['special', 'LPK Special'],
                      ['featured', 'Featured'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setScope(val)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        scope === val
                          ? 'bg-[#C5FF45] text-[#101010]'
                          : 'text-[#A0A0A0] hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {/* Category Select Dropdown */}
                <div className="flex items-center gap-2">
                  <label htmlFor="lpk-category-filter" className="text-xs text-[#A0A0A0]">
                    Category
                  </label>
                  <select
                    id="lpk-category-filter"
                    value={selectedCategoryId}
                    onChange={(e) => setSelectedCategoryId(e.target.value)}
                    className="rounded-lg border border-[#303030] bg-[#101010] px-3 py-1.5 text-xs text-white focus:border-[#C5FF45] focus:outline-none cursor-pointer"
                  >
                    <option value="all">All 17 Categories</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.indexLabel} — {cat.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* AI Platform Compatibility Filter */}
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pt-0.5">
                <button
                  type="button"
                  onClick={() => setSelectedTool('all')}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedTool === 'all'
                      ? 'bg-white text-[#101010]'
                      : 'bg-[#202020] text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  Any AI Tool
                </button>
                {ALL_AI_TOOLS.map((tool) => (
                  <button
                    key={tool}
                    type="button"
                    onClick={() => setSelectedTool(tool)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedTool === tool
                        ? 'bg-white text-[#101010]'
                        : 'bg-[#202020] text-[#A0A0A0] hover:text-white'
                    }`}
                  >
                    {tool}
                  </button>
                ))}
              </div>
            </div>

            {/* Result Count Sub-bar */}
            <div className="flex items-center justify-between px-5 py-2.5 text-xs text-[#A0A0A0] sm:px-6">
              <span className="font-mono tabular-nums">
                {filteredPrompts.length}{' '}
                {filteredPrompts.length === 1 ? 'prompt' : 'prompts'} matched
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs text-[#C5FF45] hover:underline cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>

            {/* Results List */}
            <div className="flex-1 overflow-y-auto px-5 pb-6 sm:px-6">
              {filteredPrompts.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-[#242424] bg-[#161616] px-6 py-14 text-center">
                  <p className="font-display text-lg font-semibold text-white">
                    No prompts match those filters
                  </p>
                  <p className="mt-1.5 max-w-sm text-sm text-[#A0A0A0]">
                    Try a broader keyword or clear your active AI tool and category filters.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 rounded-xl bg-[#C5FF45] px-4 py-2 text-xs font-semibold text-[#101010] cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[#222222] rounded-2xl border border-[#262626] bg-[#151515]">
                  {filteredPrompts.map((prompt) => {
                    const cat = CATEGORY_BY_ID[prompt.categoryId];
                    return (
                      <button
                        key={prompt.id}
                        type="button"
                        onClick={() => {
                          onSelectPrompt(prompt);
                          onClose();
                        }}
                        className="group flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#1D1D1D] cursor-pointer"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#A0A0A0]">
                            <span
                              className={
                                prompt.isSpecial ? 'font-medium text-[#C5FF45]' : 'text-white/80'
                              }
                            >
                              {prompt.isSpecial ? 'LPK Special' : cat?.title}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{prompt.recommendedTools.join(' / ')}</span>
                          </div>
                          <h3 className="mt-1 font-display text-base font-bold text-white group-hover:text-[#C5FF45] sm:text-lg">
                            {prompt.title}
                          </h3>
                          <p className="mt-1 line-clamp-1 text-sm text-[#A0A0A0]">
                            {prompt.shortDescription}
                          </p>
                        </div>
                        <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#303030] text-[#A0A0A0] transition-colors group-hover:border-[#C5FF45] group-hover:bg-[#C5FF45] group-hover:text-[#101010]">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
