'use client';

import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '@/data/profile';

export default function AboutEducationSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              About Me
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-300">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            id="education"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-2xl border border-slate-800/90 bg-[#0B1224] p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-semibold tracking-tight text-slate-50">
                  Education
                </h2>
              </div>

              <div className="mt-6 space-y-3">
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  {PROFILE.education.degree}
                </h3>
                <p className="flex items-center gap-2 text-sm font-medium text-blue-300">
                  <MapPin className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <span>
                    {PROFILE.education.institution}, {PROFILE.education.location}
                  </span>
                </p>
                <p className="text-sm leading-relaxed text-slate-300">
                  {PROFILE.education.status}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4 text-sm">
                <span className="flex items-center gap-2 text-slate-400">
                  <Calendar className="h-4 w-4 text-purple-400" aria-hidden="true" />
                  <span>Expected graduation</span>
                </span>
                <span className="font-mono-code font-semibold text-slate-100">
                  {PROFILE.education.expectedGraduation}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
