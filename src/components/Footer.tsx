import { Linkedin, Github, ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navLinks, profile } from '@/data/content';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950/70 py-10">
      <div className="section-shell flex flex-col items-center gap-6 text-center">
        <a href="#home" className="font-display text-lg font-bold">
          <span className="neon-text">DEVA DHANISH V</span>
        </a>
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs text-slate-400 transition-colors hover:text-electric-soft"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex gap-3">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="glass-card glass-card-hover flex h-9 w-9 items-center justify-center text-slate-300"
          >
            <Linkedin size={16} aria-hidden />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="glass-card glass-card-hover flex h-9 w-9 items-center justify-center text-slate-300"
          >
            <Github size={16} aria-hidden />
          </a>
        </div>
        <p className="font-mono text-xs text-slate-500">
          © {new Date().getFullYear()} DEVA DHANISH V · Exploring Technology. Building Skills. Securing the Future.
        </p>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-electric/50 bg-navy-900/90 text-electric-soft shadow-[0_0_20px_rgba(47,123,255,0.3)] backdrop-blur transition-all duration-300 hover:bg-electric hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-soft ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp size={19} aria-hidden />
    </button>
  );
}
