import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { NichesShowcase } from '../community/NichesShowcase';
import { CommunityBand } from '../community/CommunityBand';

interface NichesPageProps {
  onSelectCategory: (categorySlug: string) => void;
  onBackToUniverse: () => void;
}

export function NichesPage({ onSelectCategory, onBackToUniverse }: NichesPageProps) {
  return (
    <div className="bg-[#101010]">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[1440px] px-6 pt-10 sm:px-10"
      >
        <button
          type="button"
          onClick={onBackToUniverse}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#A0A0A0] transition-colors hover:text-[#C5FF45] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Floating Universe</span>
        </button>
      </motion.div>

      <NichesShowcase onSelectCategory={onSelectCategory} sectionId="niches-page-grid" />
      <CommunityBand />
    </div>
  );
}
