import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  Briefcase,
  Calculator,
  Code2,
  Compass,
  Database,
  Table2,
  TrendingUp,
} from 'lucide-react';
import { LEARNING_JOURNEY } from '../data/portfolioData';

const STAGE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  calculator: Calculator,
  briefcase: Briefcase,
  compass: Compass,
  table: Table2,
  database: Database,
  'bar-chart': BarChart3,
  code: Code2,
  'trending-up': TrendingUp,
};

export const LearningJourney: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(LEARNING_JOURNEY[0].id);

  const activeIndex = LEARNING_JOURNEY.findIndex((item) => item.id === activeId);
  const activeStage = LEARNING_JOURNEY[activeIndex] || LEARNING_JOURNEY[0];
  const progressPercent = ((activeIndex + 1) / LEARNING_JOURNEY.length) * 100;

  return (
    <section
      aria-labelledby="learning-journey-heading"
      className="py-20 sm:py-24 border-t border-slate-300/60 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE] tracking-wider">
            Career Evolution
          </p>
          <h2
            id="learning-journey-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-tight"
          >
            From Accounting Ledgers to Business Intelligence.
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-[#94A3B8]">
            Select any stage to see how my financial background and ongoing
            technical training connect step by step.
          </p>
        </div>

        <div className="mt-10">
          {/* Recessed Progress Track */}
          <div className="hidden lg:block relative h-2 w-full rounded-full neu-inset mb-6 overflow-hidden p-0.5">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] via-[#22D3EE] to-[#8B5CF6]"
              initial={{ width: '12.5%' }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Career learning stages"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5"
          >
            {LEARNING_JOURNEY.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.iconKey] || Compass;
              const isSelected = stage.id === activeId;
              const isReached = idx <= activeIndex;

              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(stage.id)}
                  onMouseEnter={() => setActiveId(stage.id)}
                  className={`group text-left rounded-2xl p-3.5 transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'neu-inset ring-1 ring-[#3B82F6]/60'
                      : 'neu-surface-sm hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-[#64748B]">
                      {stage.step}
                    </span>
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isSelected
                          ? 'text-[#0891B2] dark:text-[#22D3EE]'
                          : isReached
                            ? 'text-[#3B82F6]'
                            : 'text-slate-400 dark:text-[#64748B]'
                      }`}
                    />
                  </div>
                  <p className="mt-3 font-display text-sm font-bold text-slate-900 dark:text-[#F8FAFC] leading-tight">
                    {stage.title}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-600 dark:text-[#94A3B8] leading-snug line-clamp-2">
                    {stage.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl neu-surface p-6 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#0891B2] dark:text-[#22D3EE]">
                    <span className="tabular-nums">
                      Stage {activeStage.step} of 08
                    </span>
                    <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                      ·
                    </span>
                    <span className="text-slate-600 dark:text-[#94A3B8]">
                      {activeStage.phase}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {activeStage.title} — {activeStage.shortDesc}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                    {activeStage.detail}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() =>
                      setActiveId(LEARNING_JOURNEY[Math.max(0, activeIndex - 1)].id)
                    }
                    className="px-4 py-2 text-xs font-semibold rounded-xl neu-btn-soft text-slate-700 dark:text-[#CBD5E1] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex === LEARNING_JOURNEY.length - 1}
                    onClick={() =>
                      setActiveId(
                        LEARNING_JOURNEY[
                          Math.min(LEARNING_JOURNEY.length - 1, activeIndex + 1)
                        ].id
                      )
                    }
                    className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white neu-btn-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    Next Stage
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
