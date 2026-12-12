import { ArrowLeft, Search } from 'lucide-react';

interface NotFoundPageProps {
  missingPath: string;
  onReturnHome: () => void;
  onOpenSearch: () => void;
}

export function NotFoundPage({
  missingPath,
  onReturnHome,
  onOpenSearch,
}: NotFoundPageProps) {
  return (
    <section className="mx-auto flex min-h-[72vh] max-w-[1440px] flex-col items-start justify-center px-6 py-20 sm:px-10">
      <p className="font-mono text-xs text-[#C5FF45]">404 · Orbit Not Found</p>
      <h1 className="mt-4 max-w-2xl font-display text-5xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-7xl">
        This coordinate is outside the LPK universe.
      </h1>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-[#A0A0A0]">
        We couldn’t find a prompt or page matching{' '}
        <span className="font-mono text-white">{missingPath || '/unknown'}</span>. Return
        to LPK Special or search across all 17 categories.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex items-center gap-2 rounded-xl bg-[#C5FF45] px-5 py-3 text-sm font-semibold text-[#101010] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Floating Universe</span>
        </button>
        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex items-center gap-2 rounded-xl border border-[#303030] bg-[#191919] px-5 py-3 text-sm font-medium text-white hover:border-[#C5FF45] hover:text-[#C5FF45] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Search className="h-4 w-4" />
          <span>Search Prompts</span>
        </button>
      </div>
    </section>
  );
}
