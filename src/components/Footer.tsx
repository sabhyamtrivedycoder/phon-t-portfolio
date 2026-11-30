import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, GitBranch, MessageSquare } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.discordHandle);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="connect" className="pt-10 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="sketch-box bg-[#f5f1e8]/75 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
        >
          <div>
            <span className="font-hand text-2xl text-[#587b69]">say hello</span>
            <h2 className="font-serif-display text-3xl text-[#1e1d1a] mt-0.5">
              Find me around the web
            </h2>
            <p className="text-sm text-[#67635a] mt-1.5">
              Usually hanging out in the Rounit server or sketching out new builds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-pill px-4 py-2 bg-[#1e1d1a] text-[#fbf9f4] text-xs font-mono-code inline-flex items-center gap-1.5 hover:bg-[#587b69] transition-colors"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>{PROFILE.githubUsername}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="sketch-pill px-4 py-2 bg-[#fbf9f4] text-[#1e1d1a] text-xs font-mono-code inline-flex items-center gap-1.5 hover:bg-[#ebe5d8] transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#587b69]" />
              <span>{copied ? 'Copied pho.t' : `Discord: ${PROFILE.discordHandle}`}</span>
              {copied ? <Check className="w-3.5 h-3.5 text-[#587b69]" /> : <Copy className="w-3.5 h-3.5 text-[#67635a]" />}
            </button>

            <a
              href={PROFILE.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-pill px-4 py-2 bg-[#fbf9f4] text-[#1e1d1a] text-xs font-mono-code inline-flex items-center gap-1.5 hover:bg-[#ebe5d8] transition-colors"
            >
              <span>@{PROFILE.twitterHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#67635a]" />
            </a>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono-code text-[#67635a]">
          <span>Phon ({PROFILE.githubUsername})</span>
          <span>Simple, hand-drawn &amp; uncluttered.</span>
        </div>
      </div>
    </footer>
  );
};
