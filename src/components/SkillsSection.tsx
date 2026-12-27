import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Calculator,
  Code2,
  Cpu,
  Database,
  FileCheck2,
  GitCompare,
  Globe,
  Layers,
  LayoutDashboard,
  PenTool,
  PieChart,
  Receipt,
  Search,
  Share2,
  Sparkles,
  Table2,
} from 'lucide-react';
import { SKILLS, SkillCategory, SkillStage } from '../data/portfolioData';

const CATEGORIES: SkillCategory[] = [
  'All',
  'Data Analytics',
  'Accounting & Business',
  'Digital Marketing',
  'Other Tools',
];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  table: Table2,
  'layout-dashboard': LayoutDashboard,
  database: Database,
  'bar-chart': BarChart3,
  code: Code2,
  sparkles: Sparkles,
  search: Search,
  'pie-chart': PieChart,
  calculator: Calculator,
  'file-check': FileCheck2,
  'book-open': BookOpen,
  layers: Layers,
  'git-compare': GitCompare,
  'arrow-up-right': ArrowUpRight,
  'arrow-down-left': ArrowDownLeft,
  receipt: Receipt,
  globe: Globe,
  'pen-tool': PenTool,
  share: Share2,
  briefcase: Briefcase,
  cpu: Cpu,
};

const STAGE_STYLE: Record<SkillStage, string> = {
  'Professional Experience': 'text-[#0891B2] dark:text-[#22D3EE]',
  Practiced: 'text-[#2563EB] dark:text-[#60A5FA]',
  'Currently Learning': 'text-[#7C3AED] dark:text-[#A78BFA]',
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILLS;
    return SKILLS.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  const countsByCategory = useMemo(() => {
    const map: Record<SkillCategory, number> = {
      All: SKILLS.length,
      'Data Analytics': 0,
      'Accounting & Business': 0,
      'Digital Marketing': 0,
      'Other Tools': 0,
    };
    for (const s of SKILLS) {
      map[s.category] += 1;
    }
    return map;
  }, []);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-t border-slate-300/60 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE] tracking-wider">
              Capabilities &amp; Stack
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-tight">
              My Technical Toolkit.
            </h2>
            <p className="mt-2.5 text-base text-slate-600 dark:text-[#94A3B8] max-w-2xl">
              Tools and technologies I use to explore, analyze and understand
              data — transparently grouped by experience level rather than
              arbitrary percentages.
            </p>
          </div>

          <div
            aria-label="Skill progression legend"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-[#94A3B8]"
          >
            <span className="text-[#0891B2] dark:text-[#22D3EE] font-semibold">
              Professional Experience
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#2563EB] dark:text-[#60A5FA] font-semibold">
              Practiced
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#7C3AED] dark:text-[#A78BFA] font-semibold">
              Currently Learning
            </span>
          </div>
        </div>

        {/* Neumorphic Inset Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl neu-inset w-fit max-w-full"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-active"
                    className="absolute inset-0 bg-[#3B82F6] rounded-xl shadow-sm"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {category}{' '}
                  <span className="font-mono tabular-nums opacity-80 ml-1">
                    {countsByCategory[category]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Neumorphic Skill Cards */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = ICON_MAP[skill.iconKey] || Table2;
              return (
                <motion.article
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="group rounded-2xl neu-surface-sm p-5 hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center text-[#3B82F6] group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] transition-colors shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span
                      className={`text-[11px] font-mono font-semibold text-right leading-tight ${STAGE_STYLE[skill.stage]}`}
                    >
                      {skill.stage}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {skill.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-[#64748B]">
                    {skill.category}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                    {skill.description}
                  </p>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
