import { motion } from 'framer-motion';
import { Linkedin, Github, Download, FolderKanban, Award, ShieldCheck } from 'lucide-react';
import { profile, typingRoles } from '@/data/content';
import { useTypingEffect } from './shared';

export default function Hero() {
  const typed = useTypingEffect(typingRoles);

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-16">
      <div className="section-shell grid items-center gap-12 py-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center lg:text-left"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-electric/40 bg-electric/10 px-4 py-1.5 font-mono text-xs text-electric-soft">
            <ShieldCheck size={14} aria-hidden />
            Cyber Security @ KPRIET
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl xl:text-6xl">
            HAI, I'M <span className="neon-text">DEVA DHANISH V</span>
          </h1>
          <p className="mt-5 font-mono text-base text-electric-soft sm:text-lg" aria-live="polite">
            {typed}
            <span className="animate-pulse-glow text-accent-soft">|</span>
          </p>
          <p className="mt-3 text-lg italic text-slate-400">"{profile.tagline}"</p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a href="#projects" className="btn-primary">
              <FolderKanban size={17} aria-hidden />
              View My Projects
            </a>
            <a href="#certificates" className="btn-secondary">
              <Award size={17} aria-hidden />
              Explore My Certificates
            </a>
            <a
              href={profile.resumeUrl}
              download="Deva-Dhanish-V-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-display text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-white/30 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-soft"
            >
              <Download size={17} aria-hidden />
              Download Resume
            </a>
          </div>

          <div className="mt-8 flex justify-center gap-4 lg:justify-start">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="glass-card glass-card-hover flex h-11 w-11 items-center justify-center text-slate-300 hover:text-electric-soft"
            >
              <Linkedin size={19} aria-hidden />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="glass-card glass-card-hover flex h-11 w-11 items-center justify-center text-slate-300 hover:text-electric-soft"
            >
              <Github size={19} aria-hidden />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col items-center gap-8"
        >
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-full bg-gradient-to-tr from-electric/40 to-accent/40 blur-2xl"
            />
            <div className="glass-card relative h-56 w-56 overflow-hidden rounded-full border-2 border-electric/40 p-2 sm:h-64 sm:w-64">
              <img
                src="/images/profile.svg"
                alt="Profile photo placeholder for DEVA DHANISH V"
                className="h-full w-full rounded-full object-cover"
                width={256}
                height={256}
              />
            </div>
          </div>

          <div className="glass-card relative w-full max-w-sm p-6" aria-hidden>
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-3 font-mono text-xs text-slate-400">devadhanish@secure:~</span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-[13px] leading-relaxed text-slate-300">
              <code>
                <span className="text-accent-soft">$</span> whoami{'\n'}
                <span className="text-electric-soft">&gt; cyber_security_student</span>{'\n'}
                <span className="text-accent-soft">$</span> mission{'\n'}
                <span className="text-electric-soft">&gt; learn • build • secure</span>{'\n'}
                <span className="animate-pulse-glow text-electric-soft">█</span>
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
