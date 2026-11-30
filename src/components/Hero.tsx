import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, GitBranch, MessageSquare } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SketchCompanionPet, SketchCurvedArrow, SketchUnderline } from './HandDrawnDoodles';

export const Hero: React.FC = () => {
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.discordHandle);
      setCopiedDiscord(true);
      setTimeout(() => setCopiedDiscord(false), 2000);
    } catch {
      setCopiedDiscord(false);
    }
  };

  return (
    <section id="top" className="pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-10">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#587b69] animate-pulse" />
              <span className="font-hand text-xl text-[#587b69]">
                calm code &amp; quiet software
              </span>
            </div>

            <h1 className="font-serif-display text-5xl sm:text-6xl tracking-tight text-[#1e1d1a] leading-[1.08]">
              Hey, I&apos;m{' '}
              <span className="relative inline-block italic text-[#1e1d1a]">
                {PROFILE.name}
                <SketchUnderline className="absolute -bottom-2 left-0 w-full" />
              </span>
              .
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-[#4c4942] leading-relaxed">
              {PROFILE.headline}
            </p>

            <p className="mt-3 text-sm sm:text-base text-[#67635a] leading-relaxed">
              {PROFILE.bio}
            </p>

            {/* Clean Uncluttered Action Pills */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-box px-4 py-2.5 bg-[#1e1d1a] text-[#fbf9f4] text-sm font-medium inline-flex items-center gap-2 hover:bg-[#587b69] transition-colors"
              >
                <GitBranch className="w-4 h-4" />
                <span>github.com/{PROFILE.githubUsername}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
              </a>

              <button
                type="button"
                onClick={copyDiscord}
                className="sketch-box-soft px-4 py-2.5 bg-[#f5f1e8] text-[#1e1d1a] text-sm font-medium inline-flex items-center gap-2 hover:bg-[#ebe5d8] transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#587b69]" />
                <span>{copiedDiscord ? 'Copied pho.t' : `Discord: ${PROFILE.discordHandle}`}</span>
                {copiedDiscord ? (
                  <Check className="w-3.5 h-3.5 text-[#587b69]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#67635a]" />
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Sketch Frame: Avatar + Breathing Pet Doodle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start md:items-center gap-4 shrink-0"
          >
            <div className="relative p-2 sketch-avatar-ring bg-[#f5f1e8]">
              <img
                src={PROFILE.avatarUrl}
                alt="Phon avatar"
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover"
              />
              <span className="absolute -bottom-3 -right-2 bg-[#fbf9f4] border border-[#2b2924] px-2.5 py-0.5 rounded-full font-hand text-base text-[#1e1d1a] shadow-sm">
                @{PROFILE.githubUsername}
              </span>
            </div>

            <div className="hidden md:flex flex-col items-center mt-2">
              <SketchCompanionPet />
              <div className="flex items-center gap-1 -mt-1">
                <SketchCurvedArrow className="w-7 h-6 rotate-180 opacity-75" />
                <span className="font-hand text-sm text-[#67635a]">
                  tiny desk pet
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
