import { useEffect, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function useScrollReveal() {
  return {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
  };
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div {...useScrollReveal()} className="mb-12 text-center">
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-electric-soft">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-electric to-transparent" />
    </motion.div>
  );
}

export function Section({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-24 ${className}`}>
      <div className="section-shell">{children}</div>
    </section>
  );
}

export function AnimatedGrid() {
  const reduceMotion = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-navy-950">
      <div
        className={`absolute inset-0 bg-grid-lines ${reduceMotion ? '' : 'animate-grid-pan'}`}
        style={{ backgroundSize: '48px 48px' }}
      />
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-electric/20 blur-[120px]" />
      <div className="absolute right-1/5 top-1/2 h-80 w-80 rounded-full bg-accent/15 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-electric/10 blur-[100px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 via-transparent to-navy-950" />
    </div>
  );
}

export function useTypingEffect(words: string[]) {
  const reduceMotion = useReducedMotion();
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setText(words[0]);
      return;
    }
    const word = words[wordIndex % words.length];
    const speed = deleting ? 40 : 85;
    const timer = setTimeout(
      () => {
        if (!deleting) {
          const next = word.slice(0, text.length + 1);
          setText(next);
          if (next === word) setTimeout(() => setDeleting(true), 1600);
        } else {
          const next = word.slice(0, text.length - 1);
          setText(next);
          if (next === '') {
            setDeleting(false);
            setWordIndex((i) => (i + 1) % words.length);
          }
        }
      },
      text === word && !deleting ? 1600 : speed,
    );
    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, words, reduceMotion]);

  return text;
}
