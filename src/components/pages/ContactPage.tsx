import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { copyTextToClipboard } from '../../lib/share';
import { trackEvent } from '../../lib/analytics';

export function ContactPage() {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(SITE_CONFIG.links.email.address);
    if (ok) {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    }
  };

  return (
    <div className="bg-[#101010] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#C5FF45]">Contact & Community</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl">
            Connect directly with Let People Know®
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#B5B5B5] sm:text-lg">
            Reach out for creative collaborations, prompt suggestions, community
            partnerships, or media inquiries through our official channels below.
          </p>
        </div>

        {/* Three Clean Contact Channels — Zero Backend Forms */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Instagram */}
          <a
            href={SITE_CONFIG.links.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('outbound_instagram', { source: 'contact_page' })}
            className="group flex flex-col justify-between rounded-2xl border border-[#2C2C2C] bg-[#161616] p-8 transition-colors hover:border-[#C5FF45]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#A0A0A0]">01. Instagram</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#323232] text-white transition-colors group-hover:border-[#C5FF45] group-hover:bg-[#C5FF45] group-hover:text-[#101010]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-12">
              <h2 className="font-display text-2xl font-bold text-white">
                LPK on Instagram
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                Visual carousels, AI breakdowns, reel experiments, and daily creative drops.
              </p>
              <p className="mt-5 font-mono text-xs text-[#C5FF45]">
                {SITE_CONFIG.links.instagram.handleDisplay}
              </p>
            </div>
          </a>

          {/* WhatsApp Community */}
          <a
            href={SITE_CONFIG.links.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('outbound_whatsapp', { source: 'contact_page' })}
            className="group flex flex-col justify-between rounded-2xl border border-[#2C2C2C] bg-[#161616] p-8 transition-colors hover:border-[#C5FF45]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#A0A0A0]">
                02. WhatsApp Community
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#323232] text-white transition-colors group-hover:border-[#C5FF45] group-hover:bg-[#C5FF45] group-hover:text-[#101010]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-12">
              <h2 className="font-display text-2xl font-bold text-white">
                WhatsApp Community
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                Join builders, creators, designers, and developers sharing live workflows
                and prompt discussions.
              </p>
              <p className="mt-5 font-mono text-xs text-[#C5FF45]">
                {SITE_CONFIG.links.whatsapp.label}
              </p>
            </div>
          </a>

          {/* Official Email */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#2C2C2C] bg-[#161616] p-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#A0A0A0]">03. Direct Email</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#323232] text-[#C5FF45]">
                <Mail className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-12">
              <h2 className="font-display text-2xl font-bold text-white">
                Official Email
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                For studio collaborations, curated submissions, or press inquiries.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.links.email.address}`}
                  className="font-mono text-sm text-white underline-offset-4 hover:text-[#C5FF45] hover:underline"
                >
                  {SITE_CONFIG.links.email.address}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#323232] bg-[#1F1F1F] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#C5FF45] hover:text-[#C5FF45] cursor-pointer"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C5FF45]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Configuration Note while Placeholders are Active */}
        {(SITE_CONFIG.links.instagram.isPlaceholder ||
          SITE_CONFIG.links.whatsapp.isPlaceholder ||
          SITE_CONFIG.links.email.isPlaceholder) && (
          <div className="mt-10 rounded-2xl border border-[#262626] bg-[#141414] px-6 py-5 text-xs leading-relaxed text-[#A0A0A0]">
            <span className="font-medium text-white">Configuration Ready:</span> Official
            Instagram, WhatsApp Community, and email details are centralized in{' '}
            <code className="font-mono text-[#C5FF45]">src/config/site.ts</code> so your
            final production links update across Contact, About, and Footer in one edit.
          </div>
        )}
      </div>
    </div>
  );
}
