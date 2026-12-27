import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-300/60 dark:border-slate-800/80 bg-[#DFE6F1]/70 dark:bg-[#0B111E]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-slate-300/60 dark:border-slate-800/80">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]"
            >
              ABHAY PAL<span className="text-[#3B82F6]">.</span>
            </a>
            <p className="mt-1 text-sm text-slate-600 dark:text-[#94A3B8]">
              {PROFILE.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-[#94A3B8]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="hover:text-slate-900 dark:hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.social.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
              <span>LinkedIn</span>
            </a>
            <span aria-hidden="true" className="text-slate-400 dark:text-slate-700">
              |
            </span>
            <a
              href={PROFILE.social.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] transition-colors"
            >
              <Github className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" />
              <span>GitHub</span>
            </a>
            <span aria-hidden="true" className="text-slate-400 dark:text-slate-700">
              |
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Abhay Pal"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#7C3AED] dark:text-[#8B5CF6]" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-[#64748B]">
          <p>© 2026 Abhay Pal. All Rights Reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl neu-btn-soft text-slate-700 dark:text-[#CBD5E1] cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
