'use client';

import { useEffect } from 'react';
import { Download, Eye, FileCheck2, FileWarning, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '@/data/profile';
import { SKILL_GROUPS } from '@/data/skills';

interface ResumeSectionProps {
  resumeAvailable: boolean;
  resumeDownloadUrl: string | null;
  modalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export default function ResumeSection({
  resumeAvailable,
  resumeDownloadUrl,
  modalOpen,
  onOpenModal,
  onCloseModal,
}: ResumeSectionProps) {
  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, onCloseModal]);

  return (
    <section
      id="resume"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-800/90 bg-[#0B1224] p-6 sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-sm font-medium text-blue-300">
                {resumeAvailable ? (
                  <FileCheck2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <FileWarning className="h-4 w-4 text-amber-400" aria-hidden="true" />
                )}
                <span>
                  {resumeAvailable
                    ? 'Resume PDF ready for download'
                    : 'Resume PDF ready once uploaded'}
                </span>
              </div>

              <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                Resume
              </h2>

              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Preview my academic summary or download my official resume PDF when provided. Only verified education and technical skills are listed.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-blue-500/60 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Eye className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Preview Resume</span>
              </button>

              {resumeAvailable && resumeDownloadUrl ? (
                <a
                  href={resumeDownloadUrl}
                  download={PROFILE.resumeDownloadFilename}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={onCloseModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0B1224] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-2xl font-bold text-slate-50"
                  >
                    {PROFILE.name}
                  </h3>
                  <p className="mt-1 text-sm text-blue-300">{PROFILE.role}</p>
                </div>
                <button
                  type="button"
                  aria-label="Close resume preview"
                  onClick={onCloseModal}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {resumeAvailable && resumeDownloadUrl ? (
                <div className="mt-6 space-y-4">
                  <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                    <iframe
                      title="Sanchit Kalyane Resume PDF"
                      src={resumeDownloadUrl}
                      className="h-[460px] w-full"
                    />
                  </div>
                  <div className="flex justify-end">
                    <a
                      href={resumeDownloadUrl}
                      download={PROFILE.resumeDownloadFilename}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-sm font-medium text-white hover:from-blue-500 hover:to-indigo-500"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="mt-6 space-y-6">
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-100">
                    <strong className="font-semibold">Resume PDF not uploaded yet.</strong>{' '}
                    Place your actual PDF at{' '}
                    <code className="font-mono-code text-amber-200">
                      public{PROFILE.resumePublicPath}
                    </code>{' '}
                    to activate direct one-click PDF preview and download.
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-semibold text-slate-200">
                      Education
                    </h4>
                    <div className="mt-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-300">
                      <p className="font-semibold text-slate-100">
                        {PROFILE.education.degree}
                      </p>
                      <p className="mt-1">
                        {PROFILE.education.institution}, {PROFILE.education.location}
                      </p>
                      <p className="mt-1 text-slate-400">
                        {PROFILE.education.status} Expected graduation:{' '}
                        <span className="font-mono-code text-slate-200">
                          {PROFILE.education.expectedGraduation}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-semibold text-slate-200">
                      Technical Stack
                    </h4>
                    <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {SKILL_GROUPS.map((group) => (
                        <div
                          key={group.id}
                          className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 text-sm"
                        >
                          <p className="font-medium text-blue-300">
                            {group.category}
                          </p>
                          <p className="mt-1 text-slate-300">
                            {group.items.join(' · ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex justify-end border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={onCloseModal}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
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
