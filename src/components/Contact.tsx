import { useState } from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, Mail, Send, LoaderCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { profile } from '@/data/content';
import { Section, SectionHeading, useScrollReveal } from './shared';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const loadedAt = Date.now();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/contact`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...form, loadedAt }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

      if (response.ok && data?.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '', website: '' });
      } else {
        setStatus('error');
        setErrorMessage(data?.error ?? 'Something went wrong while sending your message. Please try again later.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network problem — please check your connection and try again.');
    }
  };

  const inputClass =
    'w-full rounded-xl border border-white/15 bg-navy-900/70 px-4 py-3 text-sm text-slate-200 placeholder:text-slate-500 transition-colors focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric';

  return (
    <Section id="contact">
      <SectionHeading eyebrow="08 — Get In Touch" title="LET'S CONNECT" />
      <p className="mx-auto -mt-6 mb-12 max-w-xl text-center italic text-slate-400">
        "I'm always interested in learning, collaborating and exploring new opportunities in technology."
      </p>

      <div className="grid gap-8 lg:grid-cols-5">
        <motion.div {...useScrollReveal()} className="glass-card p-8 lg:col-span-2">
          <h3 className="font-display text-lg font-semibold text-white">Reach me directly</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Prefer social media? Connect with me on LinkedIn or check out my work on GitHub. Messages sent through the
            form land safely in my inbox.
          </p>
          <div className="mt-6 space-y-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center gap-3 p-4 text-sm text-slate-200"
            >
              <Linkedin size={18} className="text-electric-soft" aria-hidden />
              linkedin.com/in/devadhanishv
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center gap-3 p-4 text-sm text-slate-200"
            >
              <Github size={18} className="text-electric-soft" aria-hidden />
              github.com/devadhanishv
            </a>
            <div className="glass-card flex items-center gap-3 p-4 text-sm text-slate-400">
              <Mail size={18} className="text-electric-soft" aria-hidden />
              Use the form — your message goes straight to me.
            </div>
          </div>
          <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-500">
            Privacy note: your name, email and message are stored only so I can reply. They are never shared or used
            for anything else.
          </p>
        </motion.div>

        <motion.form
          {...useScrollReveal()}
          onSubmit={handleSubmit}
          className="glass-card p-8 lg:col-span-3"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                maxLength={254}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
          </div>

          {/* Hidden honeypot — bots fill it, humans never see it. */}
          <div className="hidden" aria-hidden>
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>

          <div className="mt-5">
            <label htmlFor="contact-message" className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              maxLength={2000}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="What would you like to talk about?"
              className={`${inputClass} resize-y`}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-primary mt-6 w-full justify-center disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {status === 'sending' ? (
              <>
                <LoaderCircle size={17} className="animate-spin" aria-hidden />
                Sending...
              </>
            ) : (
              <>
                <Send size={17} aria-hidden />
                Send Message
              </>
            )}
          </button>

          <div aria-live="polite" className="mt-4 min-h-6 text-sm">
            {status === 'success' && (
              <p className="flex items-center gap-2 text-green-400">
                <CheckCircle2 size={16} aria-hidden />
                Message sent. Thank you — I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="flex items-center gap-2 text-red-400">
                <AlertCircle size={16} aria-hidden />
                {errorMessage}
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </Section>
  );
}
