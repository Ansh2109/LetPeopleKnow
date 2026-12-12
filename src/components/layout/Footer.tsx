import { useState } from 'react';
import { ArrowUpRight, RotateCcw, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { trackEvent } from '../../lib/analytics';
import { LPKLogoBadge, LetPeopleKnowWordmark } from '../brand/LPKBrandMark';

interface FooterProps {
  onNavigateUniverse: (mode?: 'special' | 'all-categories') => void;
  onNavigateNiches: () => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onOpenSearch: () => void;
  onReplayIntro: () => void;
}

type InfoModalType = 'members' | 'privacy' | 'terms' | null;

export function Footer({
  onNavigateUniverse,
  onNavigateNiches,
  onNavigateAbout,
  onNavigateContact,
  onOpenSearch,
  onReplayIntro,
}: FooterProps) {
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  return (
    <footer className="border-t border-[#252525] bg-[#101010] pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="group inline-flex flex-col items-start gap-4">
              <LPKLogoBadge size="lg" />
              <LetPeopleKnowWordmark size="footer" />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A0A0A0]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-5 font-mono text-xs text-[#C5FF45]">
              Discover. Explore. Create.
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A0A0A0]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateUniverse('special')}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Home (LPK Special)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateNiches}
                  className="transition-colors hover:text-[#C5FF45] cursor-pointer"
                >
                  6 Community Niches
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSearch}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  All Prompts
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateAbout}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Community Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">Community</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A0A0A0]">
              <li>
                <a
                  href={SITE_CONFIG.links.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('outbound_instagram', { source: 'footer' })}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C5FF45]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setInfoModal('members')}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Members
                </button>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.links.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('outbound_whatsapp', { source: 'footer' })}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C5FF45]"
                >
                  <span>WhatsApp Community</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={onReplayIntro}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#A0A0A0] transition-colors hover:text-[#C5FF45] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Cinematic Intro</span>
            </button>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#222222] pt-6 text-xs text-[#888888] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} LET PEOPLE KNOW® (LPK). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setInfoModal('privacy')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setInfoModal('terms')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Info Modal for Members (Phase 2), Privacy Policy, and Terms */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setInfoModal(null);
          }}
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#303030] bg-[#161616] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-bold text-white">
                {infoModal === 'members'
                  ? 'LPK Members & Contributors'
                  : infoModal === 'privacy'
                  ? 'Privacy Policy'
                  : 'Terms and Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                aria-label="Close dialog"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#303030] text-[#A0A0A0] hover:border-[#C5FF45] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#B8B8B8]">
              {infoModal === 'members' && (
                <>
                  <p>
                    Let People Know® is curated by our core collective of creators, engineers,
                    designers, and researchers across our 6 flagship community niches.
                  </p>
                  <p>
                    The dedicated Member Management Portal (prompt submissions, category
                    review workflows, and shared analytics) is planned for Phase 2. Today’s
                    release is 100% open, frontend-only prompt discovery.
                  </p>
                </>
              )}
              {infoModal === 'privacy' && (
                <>
                  <p>
                    This MVP release of LET PEOPLE KNOW® runs entirely in your browser with
                    no user accounts, no login forms, and no personal data collection.
                  </p>
                  <p>
                    Session storage is used solely to remember that you have already viewed
                    the opening brand video during your current browser visit. External AI
                    tools (ChatGPT, Claude) and community links (Instagram, WhatsApp) are
                    governed by their respective privacy policies once you navigate to them.
                  </p>
                </>
              )}
              {infoModal === 'terms' && (
                <>
                  <p>
                    All curated prompts and workflows published on LET PEOPLE KNOW® are
                    provided for creative, educational, and commercial experimentation.
                  </p>
                  <p>
                    Always review AI-generated outputs before publishing or relying on them in
                    production. Third-party brand names belong to their respective owners.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="rounded-xl bg-[#C5FF45] px-4 py-2 text-xs font-semibold text-[#101010] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
