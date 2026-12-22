import { motion } from 'framer-motion';
import { Target, Sparkles } from 'lucide-react';
import { aboutParagraphs } from '@/data/content';
import { Section, SectionHeading, useScrollReveal } from './shared';

export default function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="01 — Who I Am" title="ABOUT ME" />
      <div className="grid gap-8 lg:grid-cols-3">
        <motion.div {...useScrollReveal()} className="glass-card glass-card-hover p-8 lg:col-span-2">
          <Sparkles className="mb-4 text-electric-soft" size={26} aria-hidden />
          <div className="space-y-4 leading-relaxed text-slate-300">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        <motion.div {...useScrollReveal()} className="glass-card glass-card-hover flex flex-col justify-center p-8">
          <Target className="mb-4 text-accent-soft" size={26} aria-hidden />
          <h3 className="font-display text-lg font-semibold text-white">My Mission</h3>
          <p className="mt-3 leading-relaxed text-slate-400">
            An ambitious Cybersecurity student actively exploring AI, Machine Learning, programming, hardware
            innovation and emerging technologies — one skill at a time.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
