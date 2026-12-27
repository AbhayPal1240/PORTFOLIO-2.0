import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { AnalyticsVisual } from './AnalyticsVisual';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden bg-analytics-grid"
    >
      {/* Subtle Ambient Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[920px] h-[440px] bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.12),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.16),transparent_68%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Portrait Identity + Core Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Compact Neumorphic Portrait Lockup */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl neu-surface-sm p-1.5 shrink-0">
                <div className="w-full h-full rounded-xl overflow-hidden bg-white">
                  <img
                    src={PROFILE.photoUrl}
                    alt="Portrait of Abhay Pal, Aspiring Data Analyst"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_22%]"
                  />
                </div>
              </div>
              <div>
                <p className="text-sm font-mono font-semibold tracking-[0.12em] text-[#0891B2] dark:text-[#22D3EE]">
                  HELLO, I&apos;M ABHAY PAL
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
                  Bhopal, Madhya Pradesh, India
                </p>
              </div>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC] leading-[1.1] max-w-2xl">
              Turning Data Into{' '}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#0891B2] to-[#7C3AED] dark:from-[#3B82F6] dark:via-[#22D3EE] dark:to-[#8B5CF6] bg-clip-text text-transparent">
                Meaningful Business Insights.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-[17px] text-slate-600 dark:text-[#94A3B8] leading-relaxed max-w-xl">
              I&apos;m an aspiring Data Analyst with a background in commerce and
              accounting, currently developing my expertise in Excel, SQL, Power BI
              and Python. I enjoy exploring data, understanding business problems
              and transforming information into meaningful insights.
            </p>

            {/* Unboxed Role Labels */}
            <div
              aria-label="Professional positioning"
              className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm font-semibold text-slate-700 dark:text-[#CBD5E1]"
            >
              {PROFILE.labels.map((label, idx) => (
                <React.Fragment key={label}>
                  <span>{label}</span>
                  {idx < PROFILE.labels.length - 1 && (
                    <span aria-hidden="true" className="text-[#3B82F6]">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-xl neu-btn-primary whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.resumePdfUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-[#F8FAFC] rounded-xl neu-btn-soft whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#3B82F6]" />
                <span>Let&apos;s Connect</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Analytics Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex items-center"
          >
            <AnalyticsVisual />
          </motion.div>
        </div>

        {/* Full-Width Key Profile Strip below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="mt-14 rounded-2xl neu-surface px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div>
            <p className="text-xs text-slate-500 dark:text-[#94A3B8]">Location</p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-[#F8FAFC] inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
              <span>Bhopal, MP, India</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
              Business Foundation
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
              B.Com · MBA (Expected 2027)
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
              Industry Experience
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-[#F8FAFC] tabular-nums">
              Dec 2023 – Aug 2026 · Accounting
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
              Core Analytics Stack
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
              Excel · SQL · Power BI · Python
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
