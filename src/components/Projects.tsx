import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Telescope, Zap, ChevronDown, type LucideIcon } from 'lucide-react';
import { projects } from '@/data/content';
import { Section, SectionHeading, useScrollReveal } from './shared';

const iconMap: Record<string, LucideIcon> = { Lightbulb, Telescope, Zap };

export default function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="projects">
      <SectionHeading eyebrow="04 — Hands-On" title="PROJECTS & TECHNICAL EXPERIENCE" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const Icon = iconMap[project.icon] ?? Lightbulb;
          const isOpen = openIndex === index;
          return (
            <motion.article
              key={project.title}
              {...useScrollReveal()}
              className="glass-card glass-card-hover flex flex-col overflow-hidden"
            >
              <div className="relative h-40 overflow-hidden border-b border-white/10 bg-navy-900">
                <img
                  src={project.image}
                  alt={`${project.title} illustration`}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border border-electric/40 bg-navy-950/80 text-electric-soft">
                  <Icon size={17} aria-hidden />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-soft">{project.subtitle}</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">{project.title}</h3>
                <div
                  className={`grid transition-all duration-300 ${isOpen ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <ul className="overflow-hidden list-inside list-disc space-y-1.5 text-sm text-slate-400">
                    {project.points.map((point) => (
                      <li key={point.slice(0, 24)}>{point}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-electric-soft transition-colors hover:text-electric focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-soft"
                >
                  {isOpen ? 'Show less' : 'Learn more'}
                  <ChevronDown
                    size={15}
                    aria-hidden
                    className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
