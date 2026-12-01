import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SamosaPresence } from '../hooks/useSamosaPresence';
import { DiscordPresenceBadge } from './DiscordPresenceBadge';

export const Navbar: React.FC<{ presence: SamosaPresence }> = ({ presence }) => {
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
          <DiscordPresenceBadge presence={presence} compact />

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
