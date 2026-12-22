import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Upload, RotateCcw, Maximize2, FileQuestion } from 'lucide-react';
import { certificateCategories, certificates, type CertificateCategory } from '@/data/content';
import { Section, SectionHeading, useScrollReveal } from './shared';
import { CertificateModal, useCertificateImages } from './CertificateStorage';

type Filter = 'All' | CertificateCategory;
const filters: Filter[] = ['All', ...certificateCategories];

// Downscale to keep saved images small enough for browser storage.
function fileToDataUrl(file: File, maxSide = 1200): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read failed'));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('canvas unavailable'));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('image load failed'));
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export default function Certificates() {
  const [filter, setFilter] = useState<Filter>('All');
  const [preview, setPreview] = useState<string | null>(null);
  const { images, setImage } = useCertificateImages();
  const fileInput = useRef<HTMLInputElement | null>(null);
  const uploadTarget = useRef<string | null>(null);

  const visible = certificates.filter((c) => filter === 'All' || c.category === filter);

  const handleUploadClick = (title: string) => {
    uploadTarget.current = title;
    fileInput.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const title = uploadTarget.current;
    event.target.value = '';
    if (!file || !title) return;
    if (!file.type.startsWith('image/')) {
      alert('Please choose an image file.');
      return;
    }
    try {
      setImage(title, await fileToDataUrl(file));
    } catch {
      alert('Could not read that image. Please try a different file.');
    }
  };

  return (
    <Section id="certificates">
      <SectionHeading eyebrow="05 — Credentials" title="CERTIFICATIONS & ACHIEVEMENTS" />

      <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter certificates">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-soft sm:text-sm ${
              filter === f
                ? 'border-electric bg-electric/20 text-electric-soft shadow-[0_0_16px_rgba(47,123,255,0.25)]'
                : 'border-white/15 bg-white/5 text-slate-400 hover:border-electric/40 hover:text-slate-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        aria-hidden
        tabIndex={-1}
      />

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((cert) => {
            const image = images[cert.title] ?? null;
            return (
              <motion.article
                key={cert.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="glass-card glass-card-hover flex flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setPreview(cert.title)}
                  className="group relative block h-36 w-full overflow-hidden border-b border-white/10 bg-navy-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-electric-soft"
                  aria-label={`Preview ${cert.title}`}
                >
                  {image ? (
                    <img
                      src={image}
                      alt={`${cert.title} certificate`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <span className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-500">
                      <FileQuestion size={30} aria-hidden />
                      <span className="font-mono text-[11px]">No image yet</span>
                    </span>
                  )}
                  <span className="absolute right-2 top-2 rounded-lg bg-navy-950/70 p-1.5 text-slate-300 opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 size={14} aria-hidden />
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-accent-soft">{cert.category}</p>
                  <h3 className="mt-1.5 font-display text-sm font-semibold leading-snug text-white">{cert.title}</h3>
                  <div className="mt-auto flex gap-2 pt-4">
                    <button
                      type="button"
                      onClick={() => handleUploadClick(cert.title)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-electric/40 bg-electric/10 px-3 py-2 text-xs font-medium text-electric-soft transition-colors hover:bg-electric/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-soft"
                    >
                      <Upload size={13} aria-hidden />
                      {image ? 'Replace Image' : 'Add Image'}
                    </button>
                    {image && (
                      <button
                        type="button"
                        onClick={() => setImage(cert.title, null)}
                        aria-label={`Reset image for ${cert.title}`}
                        className="inline-flex items-center justify-center rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-400 transition-colors hover:border-red-400/50 hover:text-red-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-soft"
                      >
                        <RotateCcw size={13} aria-hidden />
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <p className="mt-8 flex items-start justify-center gap-2 text-center text-xs text-slate-500">
        <Award size={14} className="mt-0.5 shrink-0 text-electric-soft" aria-hidden />
        Uploaded certificate images are stored only in your own browser — they are private to you.
      </p>

      <AnimatePresence>
        {preview && (
          <CertificateModal
            certificate={certificates.find((c) => c.title === preview)!}
            image={images[preview] ?? null}
            onClose={() => setPreview(null)}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}
