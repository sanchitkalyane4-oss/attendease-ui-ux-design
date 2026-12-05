'use client';

import { Code2, Cpu, Database, Layout, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { SKILL_GROUPS, type SkillIconKey } from '@/data/skills';

const ICON_MAP: Record<SkillIconKey, React.ComponentType<{ className?: string }>> = {
  code: Code2,
  layout: Layout,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Core languages, frontend frameworks, databases, and engineering tools I work with.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICON_MAP[group.iconKey];
            const isInterest = group.id === 'interest';

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`rounded-2xl border border-slate-800/90 bg-[#0B1224] p-6 transition-colors duration-150 hover:border-blue-500/40 ${
                  isInterest ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/90 text-blue-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    {group.category}
                  </h3>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-indigo-500/50 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
