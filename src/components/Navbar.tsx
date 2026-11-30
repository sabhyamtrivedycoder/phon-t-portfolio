import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, GitBranch } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.discordHandle);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 backdrop-blur-md bg-[#fbf9f4]/85 border-b border-[#e5dfd2]"
    >
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="w-7 h-7 sketch-avatar-ring overflow-hidden inline-flex items-center justify-center bg-[#f5f1e8]">
            <img src={PROFILE.avatarUrl} alt={PROFILE.name} className="w-full h-full object-cover" />
          </span>
          <span className="font-mono-code text-sm font-medium tracking-tight text-[#1e1d1a] group-hover:text-[#587b69] transition-colors">
            {PROFILE.githubUsername}
          </span>
        </a>

        <nav className="hidden sm:flex items-center gap-7 text-sm text-[#67635a]">
          <a href="#building" className="hover:text-[#1e1d1a] transition-colors">
            Building
          </a>
          <a href="#projects" className="hover:text-[#1e1d1a] transition-colors">
            GitHub
          </a>
          <a href="#connect" className="hover:text-[#1e1d1a] transition-colors">
            Connect
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyDiscord}
            className="sketch-pill px-3 py-1.5 text-xs font-mono-code text-[#1e1d1a] bg-[#f5f1e8] hover:bg-[#ebe5d8] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            title="Copy Discord handle pho.t"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#587b69]" /> : <Copy className="w-3.5 h-3.5 text-[#67635a]" />}
            <span>{copied ? 'Copied' : `dc: ${PROFILE.discordHandle}`}</span>
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 sketch-pill bg-[#1e1d1a] text-[#fbf9f4] hover:bg-[#587b69] transition-colors"
            aria-label="GitHub profile"
          >
            <GitBranch className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.header>
  );
};
