import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  DatabaseZap,
  MapPin,
} from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    [EXPERIENCE[0].id]: true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-t border-slate-300/60 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE] tracking-wider">
            Work Experience
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-tight">
            My Professional Journey.
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-[#94A3B8]">
            Practical accounting and financial operations experience that
            grounded my understanding of clean business data, reconciliations,
            and structured Excel reporting.
          </p>
        </div>

        <div className="mt-12 relative">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-5 top-3 bottom-3 w-px bg-gradient-to-b from-[#3B82F6] via-[#0891B2]/50 dark:via-[#22D3EE]/50 to-slate-300 dark:to-slate-800"
          />

          <div className="space-y-8">
            {EXPERIENCE.map((item) => {
              const isExpanded = Boolean(expandedIds[item.id]);
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                  className="relative sm:pl-16"
                >
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex absolute left-0 top-6 w-10 h-10 rounded-xl neu-surface-sm items-center justify-center text-[#3B82F6]"
                  >
                    <Briefcase className="w-4 h-4" />
                  </div>

                  <div className="rounded-[24px] neu-surface overflow-hidden">
                    <div className="p-6 sm:p-8">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#0891B2] dark:text-[#22D3EE]">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5" />
                              <span className="tabular-nums">{item.period}</span>
                            </span>
                            <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                              ·
                            </span>
                            <span className="inline-flex items-center gap-1 text-slate-600 dark:text-[#94A3B8]">
                              <MapPin className="w-3.5 h-3.5" />
                              <span>{item.location}</span>
                            </span>
                          </div>

                          <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                            {item.role}
                          </h3>
                          <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-[#CBD5E1]">
                            <Building2 className="w-4 h-4 text-[#3B82F6]" />
                            <span>{item.company}</span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleExpand(item.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] rounded-xl neu-btn-soft self-start whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>
                            {isExpanded ? 'Hide Details' : 'View Responsibilities'}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <p className="mt-4 text-sm sm:text-[15px] text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                        {item.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-6 pt-6 border-t border-slate-300/60 dark:border-slate-800/80 grid grid-cols-1 lg:grid-cols-12 gap-8">
                              <div className="lg:col-span-7">
                                <h4 className="text-xs font-mono text-slate-500 dark:text-[#94A3B8] mb-3.5">
                                  Key Responsibilities
                                </h4>
                                <ul className="space-y-2.5 text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                                  {item.responsibilities.map((resp) => (
                                    <li key={resp} className="flex items-start gap-2.5">
                                      <span
                                        aria-hidden="true"
                                        className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-2 shrink-0"
                                      />
                                      <span>{resp}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                                <div className="rounded-2xl neu-inset p-5">
                                  <div className="flex items-center gap-2 text-xs font-mono text-[#0891B2] dark:text-[#22D3EE]">
                                    <DatabaseZap className="w-4 h-4" />
                                    <span>How This Translates to Data Analytics</span>
                                  </div>
                                  <p className="mt-2.5 text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                                    {item.businessDataBridge}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-xs font-mono text-slate-500 dark:text-[#64748B]">
                                    Tools Applied
                                  </p>
                                  <p className="mt-1.5 text-sm text-slate-800 dark:text-[#CBD5E1] font-semibold">
                                    {item.toolsUsed.join('  ·  ')}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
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
