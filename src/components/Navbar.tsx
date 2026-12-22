import { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { navLinks, profile } from '@/data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass =
    'rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-electric-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-soft';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-white/10 bg-navy-950/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between" aria-label="Main navigation">
        <a
          href="#home"
          className="font-display text-base font-bold tracking-wide text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-soft"
        >
          <span className="neon-text">DD</span>
          <span className="ml-2 hidden sm:inline text-slate-300 text-sm font-medium">DEVA DHANISH V</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            download="Deva-Dhanish-V-Resume.pdf"
            className="ml-2 inline-flex items-center gap-2 rounded-xl bg-electric px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-electric-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-soft"
          >
            <Download size={15} aria-hidden />
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="rounded-lg p-2 text-slate-200 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-soft lg:hidden"
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-navy-950/95 backdrop-blur-md lg:hidden">
          <div className="section-shell flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={linkClass} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              download="Deva-Dhanish-V-Resume.pdf"
              className={`${linkClass} inline-flex items-center gap-2`}
              onClick={() => setOpen(false)}
            >
              <Download size={15} aria-hidden />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
