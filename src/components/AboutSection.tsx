import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpenCheck, BriefcaseBusiness, Compass, LineChart } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PILLARS = [
  {
    icon: BriefcaseBusiness,
    title: 'Commerce & Accounting Roots',
    detail:
      'Hands-on work with financial ledgers, GST returns, payables/receivables, and reconciliations taught me how operational data is created and verified.',
  },
  {
    icon: LineChart,
    title: 'Business Intelligence Focus',
    detail:
      'Moving beyond recording transactions to visualizing category performance, profitability drivers, and shipping trends in Power BI and Excel.',
  },
  {
    icon: Compass,
    title: 'Analytical Problem-Solving',
    detail:
      'Approaching messy business tables with curiosity, structured cleaning, and clear questions that support faster management decisions.',
  },
  {
    icon: BookOpenCheck,
    title: 'Continuous Learning',
    detail:
      'Simultaneously pursuing an MBA at Barkatullah University and practical Data Analytics training in Excel, SQL, Power BI, and Python.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start"
        >
          {/* Left Column: Narrative + Strengths */}
          <div className="lg:col-span-6">
            <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE] tracking-wider">
              About Me
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-tight">
              More Than Just Numbers.
            </h2>

            <div className="mt-7 space-y-5 text-[15px] sm:text-base text-slate-600 dark:text-[#94A3B8] leading-[1.75]">
              <p>
                I&apos;m a commerce graduate with professional experience in
                accounting and financial operations. My experience working with
                financial records, GST reporting, reconciliations and Excel
                helped me understand how businesses manage and use information.
              </p>
              <p>
                Currently, I&apos;m pursuing my MBA and receiving professional
                training in Data Analytics and Digital Marketing at Cybrom
                Technology Pvt. Ltd.
              </p>
              <p>
                I&apos;m developing my technical skills in Excel, SQL, Power BI
                and Python, with a strong interest in transforming business data
                into meaningful insights.
              </p>
              <p className="text-slate-800 dark:text-[#CBD5E1] font-semibold">
                My goal is to become a skilled Data Analyst who can combine
                business understanding with analytical and technical knowledge
                to support better decision-making.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-300/70 dark:border-slate-800/80">
              <p className="text-xs font-mono text-slate-500 dark:text-[#94A3B8] mb-2.5">
                Core Behavioral Strengths
              </p>
              <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                {PROFILE.behavioralSkills.join('  ·  ')}
              </p>
            </div>

            <div className="mt-7">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] dark:text-[#3B82F6] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
              >
                <span>See my accounting-to-analytics journey</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Sculpted Neumorphic Portrait + 4 Pillars */}
          <div className="lg:col-span-6 space-y-6">
            {/* Full Portrait Card */}
            <div className="rounded-[24px] neu-surface p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-6">
              <div className="w-40 sm:w-44 aspect-[3/4] rounded-2xl neu-inset p-2 shrink-0">
                <div className="w-full h-full rounded-xl overflow-hidden bg-white">
                  <img
                    src={PROFILE.photoUrl}
                    alt="Abhay Pal professional studio headshot"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                </div>
              </div>

              <div className="text-center sm:text-left">
                <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE]">
                  Commerce × Analytics
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-[#CBD5E1]">
                  {PROFILE.role}
                </p>
                <p className="mt-3 text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  Combining real-world accounting discipline with modern BI
                  dashboards, SQL querying, and Python fundamentals.
                </p>
              </div>
            </div>

            {/* 4 Pillars Surface */}
            <div className="rounded-[24px] neu-surface p-6 sm:p-7">
              <div className="divide-y divide-slate-300/60 dark:divide-slate-800/80">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="py-4 first:pt-1 last:pb-1 flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center shrink-0 text-[#3B82F6]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                          {pillar.title}
                        </h4>
                        <p className="mt-1 text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
