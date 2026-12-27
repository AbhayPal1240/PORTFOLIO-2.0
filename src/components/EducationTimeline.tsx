import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, MonitorCheck } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export const EducationTimeline: React.FC = () => {
  return (
    <section
      id="education"
      className="py-20 sm:py-28 border-t border-slate-300/60 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE] tracking-wider">
            Academic Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-tight">
            Education &amp; Academic Background.
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-[#94A3B8]">
            A steady commercial and computing progression — from foundational
            commerce and COPA technical certification to B.Com and ongoing MBA
            studies.
          </p>
        </div>

        <div className="mt-12 relative">
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top' }}
            className="hidden sm:block absolute left-5 top-4 bottom-4 w-px bg-gradient-to-b from-[#3B82F6] via-[#0891B2]/50 dark:via-[#22D3EE]/60 to-slate-300 dark:to-slate-800"
          />

          <div className="space-y-5">
            {EDUCATION.map((item, idx) => {
              const Icon =
                item.id === 'copa'
                  ? MonitorCheck
                  : item.id === 'mba' || item.id === 'bcom'
                    ? GraduationCap
                    : BookOpen;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="relative sm:pl-16"
                >
                  <div
                    aria-hidden="true"
                    className={`hidden sm:flex absolute left-0 top-5 w-10 h-10 rounded-xl items-center justify-center ${
                      item.status === 'Pursuing'
                        ? 'neu-surface-sm text-[#0891B2] dark:text-[#22D3EE] ring-1 ring-[#3B82F6]/40'
                        : 'neu-inset text-slate-500 dark:text-[#94A3B8]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="rounded-2xl neu-surface-sm p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                        {item.degree}
                      </h3>
                      <p className="font-mono text-xs tabular-nums shrink-0">
                        <span
                          className={
                            item.status === 'Pursuing'
                              ? 'text-[#0891B2] dark:text-[#22D3EE] font-semibold'
                              : 'text-slate-500 dark:text-[#94A3B8]'
                          }
                        >
                          {item.status}
                        </span>
                        <span aria-hidden="true" className="text-slate-400 dark:text-slate-600 mx-1.5">
                          ·
                        </span>
                        <span className="text-slate-700 dark:text-[#CBD5E1]">
                          {item.period}
                        </span>
                      </p>
                    </div>

                    <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-[#CBD5E1]">
                      {item.institution}
                    </p>
                    <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                      {item.focus}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
