import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Instagram, X } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/projects';
import type { ProjectCategory, ProjectItem } from '../types';
import { ArchitecturalVisual } from './ArchitecturalVisual';
import { EASE_ARCHITECTURAL, Reveal } from './MotionPrimitives';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onInquireProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Custom Villas',
  'Multi-Story',
  'Modern Bungalows',
];

export function ProjectsSection({ projects, onInquireProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Projects');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="bg-white border-b border-slate-200 py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* Header + Animated Filter Controls */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1E40AF] mb-2">Selected Portfolio</p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-[#0B2545]">
              Completed custom homes &amp; architectural builds.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Inspect floor configurations, build durations, and structural highlights from recent
              Aarjay Homes handovers across Ernakulam and Greater Kochi.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-[#0B2545]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterActive"
                      transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
                      className="absolute inset-0 bg-[#0B2545] rounded-md"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Staggered Editorial Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-12 text-center">
            <p className="font-display text-base font-semibold text-[#0B2545]">
              No projects listed under {activeCategory} yet
            </p>
            <p className="mt-1.5 text-sm text-slate-500">
              Select another category or publish a new residence from the Admin Panel.
            </p>
            {activeCategory !== 'All Projects' && (
              <button
                type="button"
                onClick={() => setActiveCategory('All Projects')}
                className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#1E40AF] rounded-md cursor-pointer"
              >
                Show All Projects
              </button>
            )}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isWideFeature =
                activeCategory === 'All Projects' && (index === 0 || index === 1);
              const colClass = isWideFeature ? 'lg:col-span-6' : 'lg:col-span-4';

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: (index % 3) * 0.07,
                    ease: EASE_ARCHITECTURAL,
                  }}
                  className={`${colClass} group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-[#1E40AF]/50`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className={`relative block w-full ${
                        isWideFeature ? 'aspect-[16/10]' : 'aspect-[4/3]'
                      } overflow-hidden bg-slate-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E40AF]`}
                    >
                      <ArchitecturalVisual
                        src={project.imageUrl}
                        blueprintVariant={project.blueprintVariant}
                        alt={`${project.title} in ${project.location}`}
                        title={project.title}
                        className="transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061529]/75 via-[#061529]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                          <span>Inspect Architectural Specs</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>

                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 font-mono tabular-nums">
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.areaSqFt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.completionYear}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-lg font-semibold text-[#0B2545]">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-left hover:text-[#1E40AF] transition-colors cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 truncate">{project.configuration}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:text-[#0B2545] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>View Specs</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
          </motion.div>
        )}

        {/* Official Instagram Follow Strip */}
        <Reveal className="mt-14 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-base font-semibold text-[#0B2545]">
              Follow ongoing site progress &amp; completed handovers on Instagram
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Weekly elevation reels, structural pour updates, and finished interiors from our
              Ernakulam sites.
            </p>
          </div>
          <a
            href={BUSINESS_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B2545] bg-[#F8FAFC] hover:bg-[#0B2545] hover:text-white border border-slate-300 hover:border-[#0B2545] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4 shrink-0" />
            <span>Follow {BUSINESS_CONTACT.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </Reveal>
      </div>

      {/* Animated Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#061529]/65 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
              className="bg-white border border-slate-200 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-slate-500">
                    {selectedProject.category} · {selectedProject.location}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-display text-xl font-bold text-[#0B2545]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-[#0B2545] hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-7">
                <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                  <ArchitecturalVisual
                    src={selectedProject.imageUrl}
                    blueprintVariant={selectedProject.blueprintVariant}
                    alt={`${selectedProject.title} exterior architectural view`}
                    title={selectedProject.title}
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-5 border-y border-slate-200">
                  <div>
                    <p className="text-xs text-slate-500">Total Built Area</p>
                    <p className="mt-1 font-mono tabular-nums text-sm font-semibold text-[#0B2545]">
                      {selectedProject.areaSqFt}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Build Duration</p>
                    <p className="mt-1 font-mono tabular-nums text-sm font-semibold text-[#0B2545]">
                      {selectedProject.durationMonths}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Completion</p>
                    <p className="mt-1 font-mono tabular-nums text-sm font-semibold text-[#0B2545]">
                      {selectedProject.completionYear}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Configuration</p>
                    <p className="mt-1 text-sm font-semibold text-[#0B2545]">
                      {selectedProject.configuration}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-[#0B2545]">
                    Architectural Overview
                  </h4>
                  <p className="mt-2 text-[15px] text-slate-600 leading-relaxed">
                    {selectedProject.summary}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-[#0B2545] mb-3">
                    Engineering &amp; Construction Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Have a similar residential plot? Pre-fill our consultation form with this model.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const projectToInquire = selectedProject;
                      setSelectedProject(null);
                      onInquireProject(projectToInquire);
                    }}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#0B2545] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inquire About Similar Build
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
