import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FolderGit2, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const FILTERS = ['All', 'AI & Vision', 'AWS Cloud', 'Sustainability'] as const;
type FilterType = (typeof FILTERS)[number];

function matchesFilter(category: string, filter: FilterType): boolean {
  if (filter === 'All') return true;
  if (filter === 'AI & Vision') {
    return category.includes('AI') || category.includes('Computer Vision');
  }
  if (filter === 'AWS Cloud') {
    return category.includes('AWS');
  }
  if (filter === 'Sustainability') {
    return category.includes('Sustainability');
  }
  return true;
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredProjects = PROJECTS.filter((project) =>
    matchesFilter(project.category, activeFilter)
  );

  const activeId = hoveredId ?? selectedId;
  const activeProject =
    filteredProjects.find((p) => p.id === activeId) ?? null;

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 lg:py-28 border-t border-[#8EB69B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="mb-0">
            <SectionHeader
              index="03"
              eyebrow="Projects"
              title="Structured engineering builds."
              subtitle="Hover or tap a project to view its details and preview."
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2 lg:mb-14"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(filter);
                    setHoveredId(null);
                    setSelectedId(null);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-grotesk font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#DAF1DE] text-[#051F20] shadow-sm'
                      : 'bg-[#163832]/70 text-[#8EB69B] border border-[#8EB69B]/25 hover:bg-[#235347] hover:text-[#DAF1DE]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Layout: Compact Project List on Left, Blank Space / Pop-up Details on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start lg:min-h-[460px]">
          {/* Left Side: Small Compact Project List */}
          <div
            onMouseLeave={() => setHoveredId(null)}
            className="lg:col-span-5 divide-y divide-[#8EB69B]/15 border-y border-[#8EB69B]/15"
          >
            {filteredProjects.map((project, idx) => {
              const isActive = activeProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(project.id)}
                  onFocus={() => setHoveredId(project.id)}
                  onClick={() =>
                    setSelectedId((prev) =>
                      prev === project.id ? null : project.id
                    )
                  }
                  className={`w-full text-left py-4 px-3 sm:px-4 flex items-center justify-between gap-4 transition-all duration-200 cursor-pointer group ${
                    isActive
                      ? 'bg-white/[0.06] text-[#DAF1DE]'
                      : 'hover:bg-white/[0.03] text-[#DAF1DE]/80'
                  }`}
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span className="font-mono-tech text-[11px] text-[#8EB69B]/70 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`font-grotesk text-sm sm:text-base font-semibold truncate transition-colors ${
                          isActive
                            ? 'text-[#DAF1DE]'
                            : 'text-[#DAF1DE]/85 group-hover:text-white'
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8EB69B]/75 mt-0.5">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? 'text-[#DAF1DE] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#8EB69B]/40 group-hover:text-[#8EB69B]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Side: Blank by default, pops up project details + photo on hover or select */}
          <div className="lg:col-span-7 lg:min-h-[420px] flex items-start justify-center">
            <AnimatePresence mode="wait">
              {activeProject && (
                <motion.article
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -8, scale: 0.98, filter: 'blur(4px)' }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full rounded-3xl glass-card overflow-hidden border border-[#8EB69B]/30"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#8EB69B]/20 bg-[#051F20]/40">
                    <img
                      src={activeProject.image}
                      alt={`${activeProject.title} visual preview`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded-full bg-[#051F20]/80 backdrop-blur-md text-[#DAF1DE] border border-[#8EB69B]/25 truncate">
                        {activeProject.category}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${activeProject.title} on GitHub`}
                          className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-[#DAF1DE] text-[#051F20] text-[11px] font-grotesk font-semibold hover:bg-[#8EB69B] transition-colors"
                        >
                          <FolderGit2 className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                        {selectedId === activeProject.id && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedId(null);
                              setHoveredId(null);
                            }}
                            aria-label="Close project details"
                            className="p-1.5 rounded-full bg-[#051F20]/80 backdrop-blur-md text-[#DAF1DE] border border-[#8EB69B]/25 hover:bg-[#235347] transition-colors cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-7">
                    <h3 className="font-grotesk text-xl sm:text-2xl font-bold text-[#DAF1DE]">
                      {activeProject.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#DAF1DE]/80 leading-relaxed">
                      {activeProject.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {activeProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8EB69B]"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8EB69B] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-4 border-t border-[#8EB69B]/15 flex flex-wrap gap-2">
                      {activeProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[#051F20]/55 text-[#DAF1DE]/90 border border-[#8EB69B]/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
