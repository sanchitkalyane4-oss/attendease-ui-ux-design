'use client';

import { useEffect, useState } from 'react';
import { Award, FileText, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CERTIFICATIONS, type CertificationItem } from '@/data/certifications';

export default function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Certifications
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Foundational coursework and certifications. Certificate titles and PDF links can be updated directly in the certifications data file.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B1224] p-6 transition-colors duration-150 hover:border-blue-500/40"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-lg font-semibold text-slate-100">
                  {cert.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {cert.note}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-4">
                {cert.pdfUrl ? (
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white transition-all hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>View Certificate PDF</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/75 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <FileText className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <span>Certificate PDF (Add Link)</span>
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-slate-700/80 bg-[#0B1224] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-indigo-300">
                    {selectedCert.issuer}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="font-display mt-1 text-lg font-bold text-slate-50"
                  >
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close certificate notice"
                  onClick={() => setSelectedCert(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                No certificate PDF file is linked yet. To attach your verified PDF, place it in{' '}
                <code className="font-mono-code text-blue-300">public/certificates/</code> and update{' '}
                <code className="font-mono-code text-blue-300">pdfUrl</code> in{' '}
                <code className="font-mono-code text-blue-300">data/certifications.ts</code>.
              </p>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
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
