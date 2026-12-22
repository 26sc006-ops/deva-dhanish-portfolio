import { motion } from 'framer-motion';
import { Trophy, Medal, Target, Users, Flame, HeartHandshake, Puzzle, MessageSquare, GraduationCap, type LucideIcon } from 'lucide-react';
import { activities, strengths, languages } from '@/data/content';
import { Section, SectionHeading, useScrollReveal } from './shared';

const activityIcons: Record<string, LucideIcon> = { Trophy, Medal, Target, Users, Flame, HeartHandshake };
const strengthIcons: Record<string, LucideIcon> = { Puzzle, Users, MessageSquare, GraduationCap };

export default function Activities() {
  return (
    <>
      <Section id="activities">
        <SectionHeading eyebrow="06 — Beyond the Classroom" title="SPORTS, CLUBS & ACTIVITIES" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity, index) => {
            const Icon = activityIcons[activity.icon] ?? Users;
            return (
              <motion.div
                key={activity.title}
                {...useScrollReveal()}
                transition={{ delay: (index % 3) * 0.08 }}
                className="glass-card glass-card-hover flex items-start gap-4 p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent-soft">
                  <Icon size={20} aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold leading-snug text-white">{activity.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-400">{activity.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <Section id="strengths" className="pt-0">
        <SectionHeading eyebrow="07 — How I Work" title="PERSONAL STRENGTHS" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((strength, index) => {
            const Icon = strengthIcons[strength.icon] ?? Puzzle;
            return (
              <motion.div
                key={strength.name}
                {...useScrollReveal()}
                transition={{ delay: index * 0.08 }}
                className="glass-card glass-card-hover flex flex-col items-center p-7 text-center"
              >
                <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-electric/30 bg-electric/10 text-electric-soft">
                  <Icon size={24} aria-hidden />
                </span>
                <h3 className="font-display text-sm font-semibold text-white">{strength.name}</h3>
              </motion.div>
            );
          })}
        </div>

        <motion.div {...useScrollReveal()} className="mt-12 flex flex-col items-center gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-500">Languages</p>
          <div className="flex gap-3">
            {languages.map((language) => (
              <span
                key={language}
                className="glass-card px-6 py-2.5 font-display text-sm font-medium text-electric-soft"
              >
                {language}
              </span>
            ))}
          </div>
        </motion.div>
      </Section>
    </>
  );
}
