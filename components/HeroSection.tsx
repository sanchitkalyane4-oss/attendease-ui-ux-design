'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '@/data/profile';
import { HERO_IMAGE } from './portfolio-images';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export default function HeroSection({ onDownloadResume }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-600/15 via-indigo-500/10 to-purple-600/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <p className="text-sm font-medium tracking-wide text-blue-300/90">
            {PROFILE.role}
          </p>

          <h1
            style={{ textWrap: 'balance' }}
            className="font-display mt-4 text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl"
          >
            Sanchit{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Kalyane
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span>View My Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-slate-900/75 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-slate-800/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Download Resume</span>
            </button>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-800 bg-transparent px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-slate-600 hover:bg-slate-900/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Mail className="h-4 w-4 text-purple-400" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-800/80 pt-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sanchit Kalyane on GitHub"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
            >
              <Github className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <span aria-hidden="true" className="text-slate-700">
              ·
            </span>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sanchit Kalyane on LinkedIn"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
            >
              <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <span aria-hidden="true" className="hidden text-slate-700 sm:inline">
              ·
            </span>

            <span className="w-full text-sm text-slate-400 sm:w-auto">
              {PROFILE.education.institution}, {PROFILE.education.location}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1224] sm:h-80 lg:h-full lg:min-h-[360px]">
            {!imageFailed ? (
              <Image
                src={HERO_IMAGE}
                alt="Abstract geometric blue and violet architectural prism representing AI and software engineering"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B1224] via-[#131C3A] to-[#1A133B] p-6 text-center">
                <p className="font-display text-lg font-semibold text-slate-200">
                  Artificial Intelligence & Software Engineering
                </p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18]/70 via-transparent to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
