import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusCircle } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { ProjectDetails } from './ProjectDetails';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-t border-slate-300/60 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE] tracking-wider">
            Featured Work
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-tight">
            Turning Knowledge Into Projects.
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-[#94A3B8]">
            Practical projects that demonstrate my analytical and technical
            learning — built with real datasets, clear KPIs, and business
            storytelling.
          </p>
        </motion.div>

        <div className="mt-10 space-y-8">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onExplore={setSelectedProject}
            />
          ))}
        </div>

        {/* Modular Upcoming Projects Note */}
        <div className="mt-8 rounded-2xl neu-inset p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <PlusCircle className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-[#F8FAFC]">
                More Analytics Projects In Progress
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
                Currently developing SQL querying case studies, Advanced Excel
                financial dashboards, and Python exploratory analyses through
                ongoing training at Cybrom Technology Pvt. Ltd.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="text-xs font-semibold text-[#0891B2] dark:text-[#22D3EE] hover:underline whitespace-nowrap shrink-0"
          >
            Request Latest Work →
          </a>
        </div>
      </div>

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
