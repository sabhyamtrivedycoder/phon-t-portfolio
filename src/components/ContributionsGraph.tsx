import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  ContributionDay,
  INITIAL_CONTRIBUTIONS,
  INITIAL_CONTRIBUTIONS_TOTAL,
} from '../data/contributionsSnapshot';
import { PROFILE } from '../data/portfolioData';

const LEVEL_COLORS: Record<number, string> = {
  0: '#eae4d7',
  1: '#c4d6cb',
  2: '#8fb39e',
  3: '#587b69',
  4: '#315141',
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatHumanDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  return `${MONTH_NAMES[m - 1]} ${d}, ${y}`;
}

export const ContributionsGraph: React.FC = () => {
  const [days, setDays] = useState<ContributionDay[]>(INITIAL_CONTRIBUTIONS);
  const [total, setTotal] = useState<number>(INITIAL_CONTRIBUTIONS_TOTAL);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUsername}?y=last`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.contributions)) return;
        setDays(data.contributions);
        if (typeof data.total?.lastYear === 'number') {
          setTotal(data.total.lastYear);
        }
      })
      .catch(() => {
        // Keep seeded contributions snapshot if network is offline
      });
    return () => {
      active = false;
    };
  }, []);

  const { weeks, monthLabels } = useMemo(() => {
    if (days.length === 0) return { weeks: [] as (ContributionDay | null)[][], monthLabels: [] as { col: number; label: string }[] };

    const gridWeeks: (ContributionDay | null)[][] = [];
    const firstDate = new Date(`${days[0].date}T00:00:00Z`);
    const leadingEmpty = firstDate.getUTCDay();

    let currentWeek: (ContributionDay | null)[] = Array(leadingEmpty).fill(null);

    for (const day of days) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        gridWeeks.push(currentWeek);
        currentWeek = [];
      }
    }
    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push(null);
      }
      gridWeeks.push(currentWeek);
    }

    const labels: { col: number; label: string }[] = [];
    let lastMonth = -1;
    gridWeeks.forEach((week, colIdx) => {
      const firstValid = week.find((d) => d !== null);
      if (!firstValid) return;
      const monthIdx = Number(firstValid.date.split('-')[1]) - 1;
      if (monthIdx !== lastMonth) {
        if (labels.length === 0 || colIdx - labels[labels.length - 1].col >= 3) {
          labels.push({ col: colIdx, label: MONTH_NAMES[monthIdx] });
        }
        lastMonth = monthIdx;
      }
    });

    return { weeks: gridWeeks, monthLabels: labels };
  }, [days]);

  return (
    <section id="contributions" className="py-6 sm:py-8">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="sketch-box-soft bg-[#f5f1e8]/70 p-5 sm:p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <h3 className="font-serif-display text-2xl text-[#1e1d1a]">
                Contributions
              </h3>
              <span className="font-mono-code text-xs text-[#587b69]">
                {total} in the last year
              </span>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-code text-xs text-[#67635a] hover:text-[#1e1d1a] inline-flex items-center gap-1 transition-colors"
            >
              <span>@{PROFILE.githubUsername}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Scrollable Heatmap Grid */}
          <div className="overflow-x-auto pb-1">
            <div className="inline-block min-w-[680px] w-full">
              {/* Month Labels Row */}
              <div className="relative h-4 mb-1.5 pl-7 text-[10px] font-mono-code text-[#67635a]">
                {monthLabels.map((m) => (
                  <span
                    key={`${m.label}-${m.col}`}
                    className="absolute top-0"
                    style={{ left: `calc(1.75rem + ${(m.col / Math.max(weeks.length, 1)) * 100}% * 0.96)` }}
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                {/* Weekday Labels */}
                <div className="grid grid-rows-7 gap-[3px] text-[10px] font-mono-code text-[#67635a] pr-1 select-none w-6 shrink-0">
                  <span />
                  <span className="leading-[11px]">Mon</span>
                  <span />
                  <span className="leading-[11px]">Wed</span>
                  <span />
                  <span className="leading-[11px]">Fri</span>
                  <span />
                </div>

                {/* 53 Weeks Grid */}
                <div
                  className="grid gap-[3px] flex-1"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                >
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                      {week.map((day, dIdx) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHovered(day)}
                            onFocus={() => setHovered(day)}
                            onMouseLeave={() => setHovered(null)}
                            className="w-full aspect-square rounded-[2.5px] border border-[#1e1d1a]/10 transition-transform hover:scale-125 focus:outline-none cursor-default"
                            style={{ backgroundColor: LEVEL_COLORS[day.level] || LEVEL_COLORS[0] }}
                            aria-label={`${day.count} contributions on ${day.date}`}
                          />
                        ) : (
                          <span key={`empty-${wIdx}-${dIdx}`} className="w-full aspect-square" />
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quiet Summary & Legend */}
          <div className="mt-3.5 pt-3 border-t border-[#e5dfd2] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] font-mono-code text-[#67635a]">
            <span>
              {hovered
                ? `${hovered.count} ${hovered.count === 1 ? 'contribution' : 'contributions'} on ${formatHumanDate(hovered.date)}`
                : 'Hover a day to inspect activity'}
            </span>

            <div className="flex items-center gap-1.5">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  className="w-2.5 h-2.5 rounded-[2px] border border-[#1e1d1a]/10 inline-block"
                  style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
