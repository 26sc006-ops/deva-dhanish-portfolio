import { motion } from 'framer-motion';
import {
  Code2,
  ShieldCheck,
  Brain,
  Cpu,
  FileSpreadsheet,
  Folders,
  Palette,
  Box,
  PencilRuler,
  type LucideIcon,
} from 'lucide-react';
import { skills } from '@/data/content';
import { Section, SectionHeading } from './shared';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  ShieldCheck,
  Brain,
  Cpu,
  FileSpreadsheet,
  Folders,
  Palette,
  Box,
  PencilRuler,
};

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="03 — What I'm Learning" title="TECHNICAL SKILLS" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, index) => {
          const Icon = iconMap[skill.icon] ?? Code2;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
              className="glass-card glass-card-hover group p-6"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-electric/30 bg-electric/10 text-electric-soft transition-all duration-300 group-hover:shadow-[0_0_18px_rgba(47,123,255,0.35)]">
                  <Icon size={22} aria-hidden />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-white">{skill.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{skill.level}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      <p className="mt-8 text-center font-mono text-xs text-slate-500">
        Proficiency levels reflect current learning stage — no inflated claims.
      </p>
    </Section>
  );
}
