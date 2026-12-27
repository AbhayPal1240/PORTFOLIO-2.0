import React from 'react';
import { motion } from 'framer-motion';
import { BookMarked, CalendarClock, Check, MapPin } from 'lucide-react';
import { TRAINING } from '../data/portfolioData';

export const TrainingSection: React.FC = () => {
  return (
    <section
      aria-labelledby="training-heading"
      className="py-20 sm:py-24 border-t border-slate-300/60 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-[28px] neu-surface p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE] tracking-wider">
                Professional Training
              </p>
              <h2
                id="training-heading"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-tight"
              >
                Continuous Learning &amp; Professional Development.
              </h2>

              <div className="mt-6 space-y-2">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                  {TRAINING.program}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-700 dark:text-[#CBD5E1]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
                    <span>{TRAINING.institute}</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#0891B2] dark:text-[#22D3EE] tabular-nums">
                    <CalendarClock className="w-3.5 h-3.5" />
                    <span>
                      {TRAINING.period} ({TRAINING.status})
                    </span>
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-[15px] text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                {TRAINING.description}
              </p>

              <p className="mt-4 text-xs sm:text-sm text-slate-700 dark:text-[#CBD5E1] pt-4 border-t border-slate-300/60 dark:border-slate-800/80 flex items-start gap-2">
                <BookMarked className="w-4 h-4 text-[#7C3AED] dark:text-[#8B5CF6] shrink-0 mt-0.5" />
                <span>{TRAINING.note}</span>
              </p>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-mono text-slate-500 dark:text-[#94A3B8] mb-4">
                Active Training Curriculum &amp; Practice Modules
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {TRAINING.topics.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center gap-3 rounded-xl neu-inset px-4 py-3 text-sm font-medium text-slate-800 dark:text-[#F8FAFC]"
                  >
                    <Check className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
