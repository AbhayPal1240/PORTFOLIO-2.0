import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { ArrowUpRight, BarChart3, Layers, TrendingUp } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

type ViewMode = 'category' | 'region';

const useCountUp = (target: number, durationMs = 1100, decimals = 2) => {
  const [value, setValue] = useState(target);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Number((target * eased).toFixed(decimals)));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs, decimals]);

  return value;
};

export const AnalyticsVisual: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('category');
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const project = PROJECTS[0];
  const salesCount = useCountUp(12.64, 1200, 2);
  const profitCount = useCountUp(1.47, 1300, 2);
  const qtyCount = useCountUp(178, 1100, 0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((relX * 9).toFixed(2)),
      y: Number((relY * 9).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const chartData =
    viewMode === 'category'
      ? project.dashboardData.categorySales.map((d) => ({
          label: d.name === 'Office Supplies' ? 'Office' : d.name,
          fullName: d.name,
          sales: d.sales,
          profit: d.profit,
        }))
      : project.dashboardData.regionalSales.slice(0, 5).map((d) => ({
          label: d.region,
          fullName: d.region,
          sales: d.sales,
          profit: d.profit,
        }));

  const barColors = isDark
    ? ['#3B82F6', '#22D3EE', '#8B5CF6', '#60A5FA', '#38BDF8']
    : ['#2563EB', '#0891B2', '#7C3AED', '#3B82F6', '#0284C7'];

  const axisTickColor = isDark ? '#94A3B8' : '#475569';
  const axisYTickColor = isDark ? '#64748B' : '#64748B';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0E1525' : '#F8FAFC',
    border: isDark ? '1px solid rgba(71, 85, 105, 0.7)' : '1px solid rgba(148, 163, 184, 0.5)',
    borderRadius: '12px',
    fontSize: '12px',
    color: isDark ? '#F8FAFC' : '#0F172A',
    boxShadow: isDark
      ? '0 10px 25px rgba(0,0,0,0.45)'
      : '0 8px 20px rgba(15,23,42,0.12)',
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-full flex items-center justify-center py-2"
    >
      {/* Subtle Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.14),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(34,211,238,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.18),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(34,211,238,0.12),transparent_50%)]"
      />

      {/* Main Neumorphic Analytics Dashboard */}
      <div
        style={{
          transform: `perspective(1100px) rotateX(${-tilt.y * 0.4}deg) rotateY(${tilt.x * 0.4}deg)`,
        }}
        className="relative w-full rounded-[24px] neu-surface p-5 sm:p-6 transition-transform duration-200 ease-out"
      >
        {/* Top Bar inside Dashboard */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-300/60 dark:border-slate-800/80">
          <div>
            <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE] tracking-wide">
              Global Superstore · Power BI Model
            </p>
            <h2 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-[#F8FAFC] mt-0.5">
              Sales &amp; Profitability Overview
            </h2>
          </div>

          {/* Neumorphic Inset Segmented Switch */}
          <div
            role="tablist"
            aria-label="Chart breakdown view"
            className="inline-flex items-center p-1 rounded-xl neu-inset"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'category'}
              onClick={() => setViewMode('category')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'category'
                  ? 'bg-[#3B82F6] text-white shadow-sm'
                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
              }`}
            >
              By Category
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'region'}
              onClick={() => setViewMode('region')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'region'
                  ? 'bg-[#3B82F6] text-white shadow-sm'
                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
              }`}
            >
              By Region
            </button>
          </div>
        </div>

        {/* KPI Row — Tactile Inset Wells */}
        <div className="grid grid-cols-3 gap-3 py-4">
          <div className="rounded-xl neu-inset p-3">
            <span className="text-[11px] sm:text-xs text-slate-600 dark:text-[#94A3B8] block">
              Total Sales
            </span>
            <span className="font-mono tabular-nums text-base sm:text-xl font-bold text-slate-900 dark:text-[#F8FAFC] mt-0.5 block">
              ${salesCount.toFixed(2)}M
            </span>
          </div>
          <div className="rounded-xl neu-inset p-3">
            <span className="text-[11px] sm:text-xs text-slate-600 dark:text-[#94A3B8] block">
              Total Profit
            </span>
            <span className="font-mono tabular-nums text-base sm:text-xl font-bold text-[#0891B2] dark:text-[#22D3EE] mt-0.5 block">
              ${profitCount.toFixed(2)}M
            </span>
          </div>
          <div className="rounded-xl neu-inset p-3">
            <span className="text-[11px] sm:text-xs text-slate-600 dark:text-[#94A3B8] block">
              Quantity
            </span>
            <span className="font-mono tabular-nums text-base sm:text-xl font-bold text-slate-900 dark:text-[#F8FAFC] mt-0.5 block">
              {qtyCount}K
            </span>
          </div>
        </div>

        {/* Interactive Bar Chart inside Recessed Well */}
        <div className="rounded-2xl neu-inset p-4">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-[#94A3B8] mb-3">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-[#F8FAFC]">
              <BarChart3 className="w-3.5 h-3.5 text-[#3B82F6]" />
              {viewMode === 'category'
                ? 'Revenue by Category ($M)'
                : 'Top Regional Markets ($M)'}
            </span>
            <span className="font-mono tabular-nums text-slate-600 dark:text-[#94A3B8]">
              {viewMode === 'category' ? 'Leader: Tech (37.5%)' : 'Leader: Central'}
            </span>
          </div>

          <div className="h-44 sm:h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
              >
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: axisYTickColor, fontSize: 11 }}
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
                  formatter={(value) => [`$${value ?? 0}M`, 'Sales']}
                />
                <Bar dataKey="sales" radius={[6, 6, 0, 0]} maxBarSize={44}>
                  {chartData.map((entry, idx) => (
                    <Cell
                      key={entry.label}
                      fill={barColors[idx % barColors.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lower Insights Row */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-[#94A3B8]">
                Standard Class Share
              </span>
              <span className="font-mono tabular-nums text-slate-900 dark:text-[#F8FAFC] font-semibold">
                ~60%
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full neu-inset overflow-hidden p-0.5">
              <div className="h-full w-[60%] rounded-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE]" />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-[#94A3B8]">
              <span>Top Segment: Consumer</span>
              <a
                href="#projects"
                className="inline-flex items-center gap-1 text-[#2563EB] dark:text-[#3B82F6] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] font-semibold transition-colors"
              >
                Full Dashboard
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div
            style={{
              transform: `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.45}px, 0)`,
            }}
            className="rounded-xl neu-surface-sm p-3.5 transition-transform duration-200 ease-out"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono font-semibold tracking-wider text-[#0891B2] dark:text-[#22D3EE]">
                DATA ANALYTICS
              </span>
              <TrendingUp className="w-3.5 h-3.5 text-[#3B82F6]" />
            </div>
            <p className="text-xs sm:text-[13px] text-slate-900 dark:text-[#F8FAFC] font-semibold mt-1 leading-snug">
              Turning raw data into useful insights.
            </p>
            <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-600 dark:text-[#94A3B8]">
              <Layers className="w-3 h-3 text-[#7C3AED] dark:text-[#8B5CF6]" />
              <span>Excel · SQL · Power BI · Python</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
