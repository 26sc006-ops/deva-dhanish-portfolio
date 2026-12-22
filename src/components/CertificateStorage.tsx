import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Upload, RotateCcw, Award } from 'lucide-react';
import { certificates, type Certificate } from '@/data/content';

export function CertificateModal({
  certificate,
  image,
  onClose,
}: {
  certificate: Certificate;
  image: string | null;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview of ${certificate.title}`}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        className="glass-card relative w-full max-w-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute right-3 top-3 rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-soft"
        >
          <X size={20} aria-hidden />
        </button>
        <p className="font-mono text-[11px] uppercase tracking-wider text-accent-soft">{certificate.category}</p>
        <h3 className="mt-1 font-display text-xl font-semibold text-white">{certificate.title}</h3>
        <div className="mt-5 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-navy-900">
          {image ? (
            <img src={image} alt={`${certificate.title} certificate`} className="max-h-full max-w-full object-contain" />
          ) : (
            <div className="p-8 text-center">
              <Award className="mx-auto mb-3 text-electric-soft" size={44} aria-hidden />
              <p className="font-mono text-sm text-slate-400">No certificate image added yet.</p>
              <p className="mt-2 text-xs text-slate-500">
                Use "Replace Image" on the card to upload the certificate from this device.
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function useCertificateImages() {
  const [images, setImages] = useState<Record<string, string>>({});
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    try {
      const raw = localStorage.getItem('certificate-images');
      if (raw) setImages(JSON.parse(raw));
    } catch {
      // Ignore corrupt or unavailable storage.
    }
  }, []);

  const setImage = (title: string, dataUrl: string | null) => {
    setImages((prev) => {
      const next = { ...prev };
      if (dataUrl === null) delete next[title];
      else next[title] = dataUrl;
      try {
        localStorage.setItem('certificate-images', JSON.stringify(next));
      } catch {
        alert('Not enough browser storage to save this image. Try a smaller file.');
        return prev;
      }
      return next;
    });
  };

  return { images, setImage };
}
