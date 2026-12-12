import { motion } from 'motion/react';
import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { trackEvent } from '../../lib/analytics';

export function CommunityBand() {
  return (
    <section
      aria-label="Connect with LPK Instagram and WhatsApp Community"
      className="border-t border-[#242424] bg-[#131313] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium text-[#C5FF45]">
              Connect with Let People Know®
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl">
              Join the LPK WhatsApp Community & Instagram
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
              New prompt drops, AI & Tech insights, Finance breakdowns, Facts & Awareness
              reels, Case Studies, Game Glossary guides, and Brand & Strategies discussions
              land first inside our official channels.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            {/* Official Instagram Card */}
            <motion.a
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              href={SITE_CONFIG.links.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('outbound_instagram', { source: 'community_band' })}
              className="group flex min-h-[220px] flex-col justify-between rounded-2xl border border-[#2C2C2C] bg-[#191919] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5FF45]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A0A0A0]">
                  <Instagram className="h-3.5 w-3.5 text-[#C5FF45]" />
                  <span>01 · Instagram</span>
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#323232] text-white transition-colors group-hover:border-[#C5FF45] group-hover:bg-[#C5FF45] group-hover:text-[#101010]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#C5FF45]">
                  Connect on Instagram
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
                  {SITE_CONFIG.links.instagram.handleDisplay}
                </p>
              </div>
            </motion.a>

            {/* Official WhatsApp Community Card */}
            <motion.a
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              href={SITE_CONFIG.links.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('outbound_whatsapp', { source: 'community_band' })}
              className="group flex min-h-[220px] flex-col justify-between rounded-2xl border border-[#2C2C2C] bg-[#191919] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5FF45]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A0A0A0]">
                  <MessageCircle className="h-3.5 w-3.5 text-[#C5FF45]" />
                  <span>02 · WhatsApp Hub</span>
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#323232] text-white transition-colors group-hover:border-[#C5FF45] group-hover:bg-[#C5FF45] group-hover:text-[#101010]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#C5FF45]">
                  Join WhatsApp Community
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
                  {SITE_CONFIG.links.whatsapp.label}
                </p>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
