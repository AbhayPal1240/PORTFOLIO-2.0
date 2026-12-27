import React, { useState } from 'react';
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
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Info,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

interface ProjectCardProps {
  project: ProjectItem;
  onExplore: (project: ProjectItem) => void;
}

type PreviewTab = 'sales' | 'segments';

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onExplore,
}) => {
  const [previewTab, setPreviewTab] = useState<PreviewTab>('sales');
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(
    null
  );
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    label: string
  ) => {
    if (!url) {
      e.preventDefault();
      setPlaceholderNotice(
        `${label} is currently an editable placeholder. Add your published URL inside src/data/portfolioData.ts under projects[].links.`
      );
    }
  };

  const categoryColors = isDark
    ? ['#3B82F6', '#22D3EE', '#8B5CF6']
    : ['#2563EB', '#0891B2', '#7C3AED'];
  const axisColor = isDark ? '#94A3B8' : '#475569';
  const yTickColor = isDark ? '#64748B' : '#64748B';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0E1525' : '#F8FAFC',
    border: isDark
      ? '1px solid rgba(71, 85, 105, 0.7)'
      : '1px solid rgba(148, 163, 184, 0.5)',
    borderRadius: '12px',
    fontSize: '12px',
    color: isDark ? '#F8FAFC' : '#0F172A',
    boxShadow: isDark
      ? '0 10px 25px rgba(0,0,0,0.45)'
      : '0 8px 20px rgba(15,23,42,0.12)',
  };

  return (
    <article className="rounded-[28px] neu-surface overflow-hidden">
      {/* Top Project Header */}
      <div className="p-6 sm:p-8 border-b border-slate-300/60 dark:border-slate-800/80">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE]">
              {project.category} · {project.timeframe}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-tight">
              {project.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
              {project.summary}
            </p>
            <p className="mt-4 text-xs font-mono text-slate-800 dark:text-[#CBD5E1]">
              Tools:{' '}
              <span className="text-slate-600 dark:text-[#94A3B8]">
                {project.tools.join(' · ')}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onExplore(project)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-xl neu-btn-primary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={project.links.githubPlaceholder || '#projects'}
              target={project.links.githubPlaceholder ? '_blank' : undefined}
              rel={
                project.links.githubPlaceholder
                  ? 'noopener noreferrer'
                  : undefined
              }
              onClick={(e) =>
                handleLinkClick(
                  e,
                  project.links.githubPlaceholder,
                  'GitHub Repository URL'
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] rounded-xl neu-btn-soft whitespace-nowrap shrink-0"
            >
              <FolderGit2 className="w-3.5 h-3.5 text-[#0891B2] dark:text-[#22D3EE]" />
              <span>GitHub Link</span>
            </a>

            <a
              href={project.links.liveDashboardPlaceholder || '#projects'}
              target={
                project.links.liveDashboardPlaceholder ? '_blank' : undefined
              }
              rel={
                project.links.liveDashboardPlaceholder
                  ? 'noopener noreferrer'
                  : undefined
              }
              onClick={(e) =>
                handleLinkClick(
                  e,
                  project.links.liveDashboardPlaceholder,
                  'Live Power BI Dashboard URL'
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] rounded-xl neu-btn-soft whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#8B5CF6]" />
              <span>Live Dashboard</span>
            </a>
          </div>
        </div>

        {placeholderNotice && (
          <div
            role="status"
            className="mt-4 flex items-start justify-between gap-3 rounded-xl neu-inset px-4 py-3 text-xs text-slate-700 dark:text-[#CBD5E1]"
          >
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE] shrink-0 mt-0.5" />
              <span>{placeholderNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setPlaceholderNotice(null)}
              className="text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white font-semibold shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* KPI Metrics Row */}
      <div className="p-6 sm:px-8 pb-0">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl neu-inset p-4 sm:p-5">
              <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                {metric.label}
              </p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-[#64748B]">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Dashboard Preview Panel */}
      <div className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-mono text-slate-500 dark:text-[#94A3B8]">
              Interactive Dashboard Preview
            </p>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-[#F8FAFC] mt-0.5">
              {previewTab === 'sales'
                ? 'Category & Regional Sales Performance'
                : 'Customer Segmentation & Shipping Distribution'}
            </h4>
          </div>

          <div
            role="tablist"
            aria-label="Dashboard preview charts"
            className="inline-flex items-center p-1 rounded-xl neu-inset"
          >
            <button
              type="button"
              role="tab"
              aria-selected={previewTab === 'sales'}
              onClick={() => setPreviewTab('sales')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                previewTab === 'sales'
                  ? 'bg-[#3B82F6] text-white shadow-sm'
                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
              }`}
            >
              Category &amp; Region
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={previewTab === 'segments'}
              onClick={() => setPreviewTab('segments')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                previewTab === 'segments'
                  ? 'bg-[#3B82F6] text-white shadow-sm'
                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
              }`}
            >
              Segments &amp; Shipping
            </button>
          </div>
        </div>

        {previewTab === 'sales' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl neu-inset p-5">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="font-semibold text-slate-800 dark:text-[#CBD5E1]">
                  Sales by Category ($M)
                </span>
                <span className="font-mono text-[#0891B2] dark:text-[#22D3EE] tabular-nums">
                  Technology: 37.5%
                </span>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={project.dashboardData.categorySales}
                    margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                  >
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: axisColor, fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: yTickColor, fontSize: 11 }}
                      tickFormatter={(v: number) => `$${v}M`}
                    />
                    <Tooltip
                      cursor={{
                        fill: isDark
                          ? 'rgba(59, 130, 246, 0.1)'
                          : 'rgba(59, 130, 246, 0.08)',
                      }}
                      contentStyle={tooltipStyle}
                      itemStyle={{ color: isDark ? '#F8FAFC' : '#0F172A' }}
                      formatter={(val) => [`$${val ?? 0}M`, 'Sales']}
                    />
                    <Bar dataKey="sales" radius={[6, 6, 0, 0]} maxBarSize={52}>
                      {project.dashboardData.categorySales.map((item, idx) => (
                        <Cell
                          key={item.name}
                          fill={categoryColors[idx % categoryColors.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl neu-inset p-5">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="font-semibold text-slate-800 dark:text-[#CBD5E1]">
                  Top Regions by Sales ($M)
                </span>
                <span className="font-mono text-[#2563EB] dark:text-[#3B82F6]">
                  Leading: Central
                </span>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={project.dashboardData.regionalSales}
                    layout="vertical"
                    margin={{ top: 4, right: 18, left: 6, bottom: 0 }}
                  >
                    <XAxis
                      type="number"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: yTickColor, fontSize: 11 }}
                      tickFormatter={(v: number) => `$${v}M`}
                    />
                    <YAxis
                      type="category"
                      dataKey="region"
                      axisLine={false}
                      tickLine={false}
                      width={62}
                      tick={{ fill: axisColor, fontSize: 12 }}
                    />
                    <Tooltip
                      cursor={{
                        fill: isDark
                          ? 'rgba(59, 130, 246, 0.1)'
                          : 'rgba(59, 130, 246, 0.08)',
                      }}
                      contentStyle={tooltipStyle}
                      itemStyle={{ color: isDark ? '#F8FAFC' : '#0F172A' }}
                      formatter={(val) => [`$${val ?? 0}M`, 'Sales']}
                    />
                    <Bar dataKey="sales" radius={[0, 6, 6, 0]} maxBarSize={20}>
                      {project.dashboardData.regionalSales.map((item, idx) => (
                        <Cell
                          key={item.region}
                          fill={
                            idx === 0
                              ? isDark
                                ? '#3B82F6'
                                : '#2563EB'
                              : isDark
                                ? '#22D3EE'
                                : '#0891B2'
                          }
                          fillOpacity={idx === 0 ? 1 : 0.78 - idx * 0.06}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl neu-inset p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={project.dashboardData.segmentShare}
                      dataKey="share"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={78}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {project.dashboardData.segmentShare.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={tooltipStyle}
                      itemStyle={{ color: isDark ? '#F8FAFC' : '#0F172A' }}
                      formatter={(val) => [`${val ?? 0}%`, 'Share']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE]">
                  Customer Segments
                </p>
                {project.dashboardData.segmentShare.map((seg) => (
                  <div
                    key={seg.name}
                    className="flex items-center justify-between text-sm border-b border-slate-300/60 dark:border-slate-800/70 pb-2 last:border-0"
                  >
                    <span className="inline-flex items-center gap-2 text-slate-700 dark:text-[#CBD5E1]">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: seg.color }}
                      />
                      {seg.name}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {seg.share}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl neu-inset p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={project.dashboardData.shipMode}
                      dataKey="share"
                      nameKey="mode"
                      cx="50%"
                      cy="50%"
                      innerRadius={44}
                      outerRadius={78}
                      paddingAngle={2}
                      stroke="none"
                    >
                      {project.dashboardData.shipMode.map((entry) => (
                        <Cell key={entry.mode} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={tooltipStyle}
                      itemStyle={{ color: isDark ? '#F8FAFC' : '#0F172A' }}
                      formatter={(val) => [`${val ?? 0}%`, 'Sales Share']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-mono text-[#2563EB] dark:text-[#3B82F6]">
                  Shipping Mode Share
                </p>
                {project.dashboardData.shipMode.map((ship) => (
                  <div
                    key={ship.mode}
                    className="flex items-center justify-between text-sm border-b border-slate-300/60 dark:border-slate-800/70 pb-1.5 last:border-0"
                  >
                    <span className="inline-flex items-center gap-2 text-slate-700 dark:text-[#CBD5E1]">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: ship.color }}
                      />
                      {ship.mode}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {ship.share}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Key Analytical Findings */}
        <div className="mt-7 pt-6 border-t border-slate-300/60 dark:border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {project.keyFindings.map((finding) => (
            <div
              key={finding}
              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#CBD5E1]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE] shrink-0 mt-0.5" />
              <span className="leading-relaxed">{finding}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};
