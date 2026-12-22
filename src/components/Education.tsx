import { motion } from 'framer-motion';
import { GraduationCap, School } from 'lucide-react';
import { education } from '@/data/content';
import { Section, SectionHeading, useScrollReveal } from './shared';

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading eyebrow="02 — Academic Journey" title="EDUCATION" />
      <div className="relative mx-auto max-w-3xl">
        <div aria-hidden className="absolute left-4 top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-electric via-accent/50 to-transparent sm:left-1/2" />
        <ol className="space-y-10">
          {education.map((item, index) => (
            <motion.li
              key={item.title}
              {...useScrollReveal()}
              className={`relative flex sm:w-1/2 ${
                index % 2 === 0 ? 'sm:pr-10' : 'sm:ml-auto sm:pl-10'
              } pl-12 sm:pl-0 ${index % 2 === 0 ? '' : 'sm:pl-10'}`}
            >
              <span
                aria-hidden
                className={`absolute top-6 flex h-8 w-8 items-center justify-center rounded-full border border-electric/50 bg-navy-900 left-0 ${
                  index % 2 === 0 ? 'sm:left-auto sm:-right-4' : 'sm:-left-4'
                }`}
              >
                {item.current ? (
                  <GraduationCap size={15} className="text-electric-soft" aria-hidden />
                ) : (
                  <School size={15} className="text-accent-soft" aria-hidden />
                )}
              </span>
              <div className="glass-card glass-card-hover w-full p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                  {item.current && (
                    <span className="rounded-full border border-electric/40 bg-electric/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-electric-soft">
                      Ongoing
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-400">{item.institution}</p>
                <p className="mt-3 font-mono text-xs text-electric-soft">
                  {item.period}
                  {item.score ? ` · ${item.score}` : ''}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
