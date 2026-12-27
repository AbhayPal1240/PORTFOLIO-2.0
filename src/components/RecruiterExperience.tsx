import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Download,
  Handshake,
  LineChart,
  Mail,
  UserCheck,
} from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS } from '../data/portfolioData';

type PersonaId = 'recruiter' | 'hiring-manager' | 'collaborator';

const PERSONAS: {
  id: PersonaId;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'recruiter',
    title: "I'm a Recruiter",
    subtitle: 'Quick resume brief, qualifications, work history & direct PDF download.',
    icon: UserCheck,
  },
  {
    id: 'hiring-manager',
    title: "I'm a Hiring Manager",
    subtitle: 'Power BI dashboard proof, analytical approach & technical toolkit.',
    icon: LineChart,
  },
  {
    id: 'collaborator',
    title: "I'm a Collaborator",
    subtitle: 'Shared learning projects, data explorations & direct ways to connect.',
    icon: Handshake,
  },
];

export const RecruiterExperience: React.FC = () => {
  const [selected, setSelected] = useState<PersonaId>('recruiter');
  const featuredProject = PROJECTS[0];
  const primaryRole = EXPERIENCE[0];

  return (
    <section
      aria-labelledby="recruiter-exp-heading"
      className="py-20 sm:py-28 border-t border-slate-300/60 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE] tracking-wider">
            Tailored Overview
          </p>
          <h2
            id="recruiter-exp-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-tight"
          >
            Explore My Profile Your Way.
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-[#94A3B8]">
            Choose your role below to jump straight to the facts, projects, or
            contact details most relevant to you.
          </p>
        </div>

        {/* Three Tactile Neumorphic Persona Tabs */}
        <div
          role="tablist"
          aria-label="Visitor role selector"
          className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {PERSONAS.map((persona) => {
            const Icon = persona.icon;
            const isSelected = selected === persona.id;
            return (
              <button
                key={persona.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelected(persona.id)}
                className={`text-left rounded-2xl p-6 transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'neu-inset ring-1 ring-[#3B82F6]/60'
                    : 'neu-surface-sm hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#3B82F6] text-white shadow-sm'
                        : 'neu-inset text-slate-600 dark:text-[#94A3B8]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-xs font-mono font-semibold ${
                      isSelected
                        ? 'text-[#0891B2] dark:text-[#22D3EE]'
                        : 'text-slate-400 dark:text-[#64748B]'
                    }`}
                  >
                    {isSelected ? 'Active' : 'Select'}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                  {persona.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  {persona.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-[24px] neu-surface p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {selected === 'recruiter' && (
              <motion.div
                key="recruiter"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE]">
                      Recruiter Snapshot
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                      Abhay Pal — Aspiring Data Analyst (Bhopal, India)
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                      Commerce graduate (B.Com) pursuing an MBA with over two
                      years of practical accounting experience at Shiv
                      Electronics and active Data Analytics training in Advanced
                      Excel, SQL, Power BI, and Core Python.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-300/60 dark:border-slate-800/80">
                    <div>
                      <p className="text-xs font-mono text-slate-500 dark:text-[#64748B]">
                        Core Technical Skills
                      </p>
                      <p className="mt-1.5 text-sm text-slate-700 dark:text-[#CBD5E1]">
                        Advanced Excel · SQL · Power BI · Core Python · Data
                        Cleaning · Tally Prime
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-mono text-slate-500 dark:text-[#64748B]">
                        Work Experience
                      </p>
                      <p className="mt-1.5 text-sm text-slate-700 dark:text-[#CBD5E1]">
                        {primaryRole.role} · {primaryRole.company} (
                        {primaryRole.period})
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4 rounded-2xl neu-inset p-5">
                  <p className="text-xs font-mono text-slate-500 dark:text-[#94A3B8]">
                    Education Highlights
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-[#CBD5E1]">
                    {EDUCATION.slice(0, 3).map((ed) => (
                      <li
                        key={ed.id}
                        className="flex items-baseline justify-between gap-3 border-b border-slate-300/60 dark:border-slate-800/70 pb-2 last:border-0 last:pb-0"
                      >
                        <span className="truncate font-medium">{ed.degree}</span>
                        <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8] shrink-0 tabular-nums">
                          {ed.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <a
                      href={PROFILE.resumePdfUrl}
                      download={PROFILE.resumeFilename}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-xl neu-btn-primary whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Resume (PDF)</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {selected === 'hiring-manager' && (
              <motion.div
                key="hiring-manager"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE]">
                    Hiring Manager Brief
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                    Business-First Analytical Thinking
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                    Instead of learning charts in isolation, I come from real
                    ledger reconciliation, GST filings, and Excel financial
                    reporting — meaning I check data integrity first and frame
                    dashboards around margins, categories, and operational
                    drivers.
                  </p>
                  <div className="pt-3 border-t border-slate-300/60 dark:border-slate-800/80">
                    <p className="text-xs font-mono text-slate-500 dark:text-[#64748B] mb-2">
                      Featured Power BI Proof — {featuredProject.title}
                    </p>
                    <p className="text-sm text-slate-800 dark:text-[#CBD5E1] font-mono tabular-nums">
                      $12.64M Sales · $1.47M Profit · 178K Units · Technology
                      37.5% · Standard Class ~60%
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl neu-inset p-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#2563EB] dark:text-[#3B82F6]">
                    <Briefcase className="w-4 h-4" />
                    <span>Analytical Toolkit</span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
                    Power BI (DAX Basics, KPIs, Slicers), Advanced Excel
                    (Cleaning, Dashboards, Lookups), SQL (Queries &amp;
                    Aggregations), and Core Python.
                  </p>
                  <a
                    href="#projects"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-xl neu-btn-primary whitespace-nowrap"
                  >
                    <span>Inspect Featured Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            )}

            {selected === 'collaborator' && (
              <motion.div
                key="collaborator"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE]">
                    Collaboration &amp; Peer Learning
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                    Open to Analytics Case Studies, Dashboards &amp; Discussions
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                    I enjoy collaborating on retail/financial dataset analyses,
                    Power BI dashboard critiques, SQL practice challenges, and
                    digital marketing analytics experiments.
                  </p>
                  <p className="text-sm text-slate-700 dark:text-[#CBD5E1] pt-3 border-t border-slate-300/60 dark:border-slate-800/80">
                    Areas of Interest: Business Intelligence · Sales &amp;
                    Financial Analytics · Excel Automation · SEO &amp; Growth
                    Analytics · Generative AI Workflows
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-2xl neu-inset p-5 space-y-3">
                  <p className="text-xs font-mono text-slate-500 dark:text-[#94A3B8]">
                    Direct Contact
                  </p>
                  <p className="text-sm font-mono text-slate-900 dark:text-[#F8FAFC]">
                    {PROFILE.email}
                  </p>
                  <p className="text-sm font-mono text-slate-700 dark:text-[#CBD5E1] tabular-nums">
                    {PROFILE.phone}
                  </p>
                  <div className="pt-2">
                    <a
                      href="#contact"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-xl neu-btn-primary whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Start a Conversation</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
