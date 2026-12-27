import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CheckCircle2, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({
  project,
  onClose,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const categoryColors = isDark
    ? ['#3B82F6', '#22D3EE', '#8B5CF6']
    : ['#2563EB', '#0891B2', '#7C3AED'];
  const axisColor = isDark ? '#94A3B8' : '#475569';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0E1525' : '#F8FAFC',
    border: isDark ? '1px solid #334155' : '1px solid #CBD5E1',
    borderRadius: '10px',
    fontSize: '12px',
    color: isDark ? '#F8FAFC' : '#0F172A',
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-details-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-[#040812]/82 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[28px] neu-surface"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 neu-glass">
              <div>
                <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE]">
                  {project.category} · {project.timeframe}
                </p>
                <h3
                  id="project-details-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-xl neu-btn-soft text-slate-700 dark:text-[#CBD5E1] shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0891B2] dark:text-[#22D3EE] tracking-wide">
                    01. Project Overview
                  </h4>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                    {project.overview}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-[#0891B2] dark:text-[#22D3EE] tracking-wide">
                    02. Business Problem
                  </h4>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                    {project.businessProblem}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {project.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl neu-inset p-4">
                    <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                      {m.label}
                    </p>
                    <p className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                      {m.value}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-[#64748B] mt-0.5">
                      {m.context}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-300/60 dark:border-slate-800/80">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0891B2] dark:text-[#22D3EE] tracking-wide">
                    03. Data Analysis Approach
                  </h4>
                  <ol className="mt-3 space-y-3 text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                    {project.analysisApproach.map((step, i) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-[#2563EB] dark:text-[#3B82F6] tabular-nums mt-0.5 font-semibold">
                          0{i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-[#0891B2] dark:text-[#22D3EE] tracking-wide">
                    04. Key Findings
                  </h4>
                  <ul className="mt-3 space-y-3 text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                    {project.keyFindings.map((finding) => (
                      <li key={finding} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE] shrink-0 mt-0.5" />
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-300/60 dark:border-slate-800/80">
                <h4 className="font-display text-sm font-bold text-[#0891B2] dark:text-[#22D3EE] tracking-wide">
                  05. Tools &amp; Techniques Used
                </h4>
                <p className="mt-2.5 text-sm font-mono text-slate-800 dark:text-[#F8FAFC]">
                  {project.tools.join('  ·  ')}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-300/60 dark:border-slate-800/80">
                <h4 className="font-display text-sm font-bold text-[#0891B2] dark:text-[#22D3EE] tracking-wide mb-4">
                  06. Full Dashboard Breakdown
                </h4>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="rounded-2xl neu-inset p-4">
                    <p className="text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] mb-3">
                      Sales by Category ($M)
                    </p>
                    <div className="h-44">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={project.dashboardData.categorySales}
                          margin={{ top: 4, right: 8, left: -18, bottom: 0 }}
                        >
                          <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: axisColor, fontSize: 11 }}
                          />
                          <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748B', fontSize: 11 }}
                            tickFormatter={(v: number) => `$${v}M`}
                          />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            itemStyle={{ color: isDark ? '#F8FAFC' : '#0F172A' }}
                          />
                          <Bar dataKey="sales" radius={[5, 5, 0, 0]} maxBarSize={42}>
                            {project.dashboardData.categorySales.map((d, i) => (
                              <Cell
                                key={d.name}
                                fill={categoryColors[i % categoryColors.length]}
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="rounded-2xl neu-inset p-4">
                    <p className="text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] mb-3">
                      Regional Sales Performance ($M)
                    </p>
                    <div className="h-44">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={project.dashboardData.regionalSales}
                          layout="vertical"
                          margin={{ top: 4, right: 12, left: 6, bottom: 0 }}
                        >
                          <XAxis
                            type="number"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748B', fontSize: 11 }}
                          />
                          <YAxis
                            type="category"
                            dataKey="region"
                            axisLine={false}
                            tickLine={false}
                            width={58}
                            tick={{ fill: axisColor, fontSize: 11 }}
                          />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            itemStyle={{ color: isDark ? '#F8FAFC' : '#0F172A' }}
                          />
                          <Bar
                            dataKey="sales"
                            fill={isDark ? '#3B82F6' : '#2563EB'}
                            radius={[0, 5, 5, 0]}
                            maxBarSize={16}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="rounded-2xl neu-inset p-4 flex items-center gap-4">
                    <div className="w-36 h-36 shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={project.dashboardData.segmentShare}
                            dataKey="share"
                            nameKey="name"
                            innerRadius={34}
                            outerRadius={54}
                            stroke="none"
                          >
                            {project.dashboardData.segmentShare.map((e) => (
                              <Cell key={e.name} fill={e.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex-1 space-y-2">
                      <p className="text-xs font-semibold text-slate-700 dark:text-[#CBD5E1]">
                        Customer Segment Share
                      </p>
                      {project.dashboardData.segmentShare.map((s) => (
                        <div
                          key={s.name}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-slate-600 dark:text-[#94A3B8]">
                            {s.name}
                          </span>
                          <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-[#F8FAFC]">
                            {s.share}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl neu-inset p-4 flex items-center gap-4">
                    <div className="w-36 h-36 shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={project.dashboardData.shipMode}
                            dataKey="share"
                            nameKey="mode"
                            innerRadius={30}
                            outerRadius={54}
                            stroke="none"
                          >
                            {project.dashboardData.shipMode.map((e) => (
                              <Cell key={e.mode} fill={e.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <p className="text-xs font-semibold text-slate-700 dark:text-[#CBD5E1]">
                        Ship Mode Share
                      </p>
                      {project.dashboardData.shipMode.map((s) => (
                        <div
                          key={s.mode}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-slate-600 dark:text-[#94A3B8]">
                            {s.mode}
                          </span>
                          <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-[#F8FAFC]">
                            {s.share}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
