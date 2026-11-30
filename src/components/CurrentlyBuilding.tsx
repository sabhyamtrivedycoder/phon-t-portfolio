import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Cpu } from 'lucide-react';
import { CURRENT_HIGHLIGHTS } from '../data/portfolioData';

export const CurrentlyBuilding: React.FC = () => {
  return (
    <section id="building" className="py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <span className="font-hand text-2xl text-[#b96a52]">what i&apos;m focused on</span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#1e1d1a] mt-1">
            Currently building &amp; running
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CURRENT_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.id === 'local-model-app' ? Cpu : Bot;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="sketch-box bg-[#f5f1e8]/75 p-6 sm:p-7 flex flex-col justify-between transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono-code text-[11px] tracking-wider text-[#587b69] font-medium">
                      {item.kicker}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-hand text-[#1e1d1a] bg-[#fbf9f4] border border-[#cbc3b4]">
                      {item.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 sketch-pill bg-[#fbf9f4] flex items-center justify-center text-[#1e1d1a] shrink-0">
                      <Icon className="w-5 h-5 stroke-[1.75]" />
                    </div>
                    <h3 className="font-serif-display text-2xl text-[#1e1d1a]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#4c4942] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-code text-[11px] px-2.5 py-1 rounded-md bg-[#fbf9f4] text-[#67635a] border border-[#e3dccf]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
