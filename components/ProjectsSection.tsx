'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ExternalLink, FolderGit2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '@/data/profile';
import { PROJECTS, type ProjectItem } from '@/data/projects';
import {
  PROJECT_FILTERS,
  filterProjects,
  getProjectFilterCounts,
  type ProjectFilter,
} from '@/lib/portfolio-logic';
import { PROJECT_IMAGES } from './portfolio-images';

interface ModalState {
  project: ProjectItem;
  requestedAction: 'github' | 'demo';
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [modalState, setModalState] = useState<ModalState | null>(null);

  const filteredProjects = filterProjects(PROJECTS, activeFilter);
  const filterCounts = getProjectFilterCounts(PROJECTS);

  useEffect(() => {
    if (!modalState) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalState(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalState]);

  return (
    <section
      id="projects"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Projects
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Selected engineering and AI/ML projects. Descriptions and repository links are structured for straightforward updates as builds are published.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap sm:flex-nowrap shrink-0 items-center gap-1 rounded-xl border border-slate-800 bg-[#0B1224] p-1"
          >
            {PROJECT_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-sm ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`font-mono-code text-xs ${
                      active ? 'text-blue-100' : 'text-slate-500'
                    }`}
                  >
                    ({filterCounts[filter]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="projects-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, index) => {
            const imageFailed = failedImages[project.id];
            const imageAsset = PROJECT_IMAGES[project.imageKey];

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1224] transition-colors duration-150 hover:border-blue-500/45"
              >
                <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-slate-900">
                  {!imageFailed ? (
                    <Image
                      src={imageAsset}
                      alt={`${project.title} concept interface preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0E1730] to-[#1A1338] p-4 text-center">
                      <span className="font-display text-sm font-semibold text-slate-300">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-blue-300/90">
                    <span>{project.category}</span>
                    {project.isPlaceholderDescription && (
                      <>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span className="text-slate-400">Editable Draft</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display mt-2.5 text-lg font-semibold leading-snug text-slate-50">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
                    {project.shortDescription}
                  </p>

                  <ul
                    aria-label={`Technology stack for ${project.title}`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono-code rounded-md border border-slate-800 bg-slate-900/75 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-3 border-t border-slate-800/80 pt-5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-blue-500/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <FolderGit2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
                        <span>GitHub Repo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setModalState({ project, requestedAction: 'github' })
                        }
                        aria-label={`GitHub Repository for ${project.title}`}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-500/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <FolderGit2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
                        <span>GitHub Repo</span>
                      </button>
                    )}

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-2 text-xs font-medium text-white transition-all hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setModalState({ project, requestedAction: 'demo' })
                        }
                        aria-label={`Live Demo for ${project.title}`}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-700/90 bg-slate-800/50 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-purple-500/50 hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <ExternalLink className="h-4 w-4 text-purple-400" aria-hidden="true" />
                        <span>Live Demo</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {modalState && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setModalState(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-slate-700/80 bg-[#0B1224] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-blue-300">
                    {modalState.project.category} · Link Pending
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-display mt-1 text-xl font-bold text-slate-50"
                  >
                    {modalState.project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close project details dialog"
                  onClick={() => setModalState(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {modalState.project.shortDescription}
              </p>

              <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-300">
                {modalState.requestedAction === 'github' ? (
                  <p>
                    The repository URL for this project has not been linked yet. Add the public repository link to{' '}
                    <code className="font-mono-code text-blue-300">githubUrl</code> in{' '}
                    <code className="font-mono-code text-blue-300">data/projects.ts</code>, or view Sanchit&apos;s published repositories on GitHub.
                  </p>
                ) : (
                  <p>
                    This project does not claim a live deployment yet. Add a hosted URL to{' '}
                    <code className="font-mono-code text-purple-300">liveDemoUrl</code> in{' '}
                    <code className="font-mono-code text-purple-300">data/projects.ts</code> once deployed.
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white transition-all hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  <span>Browse GitHub Profile</span>
                </a>
                <button
                  type="button"
                  onClick={() => setModalState(null)}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
