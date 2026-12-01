import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Compass, GitFork, Sparkles, Star, Terminal } from 'lucide-react';
import { GitHubRepo, INITIAL_REPOS, PROFILE } from '../data/portfolioData';

const LANGUAGE_COLORS: Record<string, string> = {
  Rust: '#b96a52',
  Python: '#587b69',
  TypeScript: '#4a6b82',
  JavaScript: '#c29b40',
};

const REPO_ICONS: Record<string, React.FC<{ className?: string }>> = {
  CocoBar: Sparkles,
  'pr-ready': Terminal,
  Kitawa: Compass,
  'ASCII-art': Code2,
  Catfish: Sparkles,
};

const EXCLUDED_REPOS = new Set(['phon-t.github.io']);

export const ProjectsSection: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>(INITIAL_REPOS);
  const [activeFilter, setActiveFilter] = useState<'all' | 'Rust' | 'Python' | 'TypeScript'>('all');

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=30`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubRepo[] | null) => {
        if (!active || !Array.isArray(data)) return;
        const originals = data.filter(
          (r) => !r.fork && !EXCLUDED_REPOS.has(r.name.toLowerCase()),
        );
        if (originals.length > 0) {
          setRepos(originals);
        }
      })
      .catch(() => {
        // Keep seeded repository snapshot if GitHub API is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered =
    activeFilter === 'all'
      ? repos
      : repos.filter((repo) => repo.language === activeFilter);

  return (
    <section id="projects" className="py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <span className="font-hand text-2xl text-[#587b69]">open source</span>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#1e1d1a] mt-1">
              Projects on GitHub
            </h2>
          </div>

          {/* Calm Minimal Language Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'Rust', 'Python', 'TypeScript'] as const).map((lang) => {
              const selected = activeFilter === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setActiveFilter(lang)}
                  className={`px-3 py-1 text-xs font-mono-code rounded-full border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#1e1d1a] text-[#fbf9f4] border-[#1e1d1a]'
                      : 'bg-[#f5f1e8] text-[#67635a] border-[#d8d1c3] hover:text-[#1e1d1a]'
                  }`}
                >
                  {lang === 'all' ? 'All' : lang}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((repo, idx) => {
            const Icon = REPO_ICONS[repo.name] || Code2;
            const dotColor = (repo.language && LANGUAGE_COLORS[repo.language]) || '#67635a';

            return (
              <motion.a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="sketch-box-soft bg-[#fbf9f4] hover:bg-[#f5f1e8]/90 p-6 flex flex-col justify-between group transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-full bg-[#f5f1e8] border border-[#d8d1c3] flex items-center justify-center text-[#1e1d1a]">
                        <Icon className="w-4 h-4 stroke-[1.75]" />
                      </span>
                      <h3 className="font-serif-display text-2xl text-[#1e1d1a] group-hover:text-[#587b69] transition-colors">
                        {repo.name}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#67635a] group-hover:text-[#1e1d1a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>

                  <p className="text-sm text-[#4c4942] leading-relaxed">
                    {repo.description || 'Open-source repository on GitHub.'}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#e8e2d5] flex items-center justify-between text-xs font-mono-code text-[#67635a]">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ backgroundColor: dotColor }}
                    />
                    <span>{repo.language || 'Code'}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5" />
                      {repo.stargazers_count}
                    </span>
                    {repo.forks_count > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="w-3.5 h-3.5" />
                        {repo.forks_count}
                      </span>
                    )}
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
