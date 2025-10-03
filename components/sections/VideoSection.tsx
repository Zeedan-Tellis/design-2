'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';

const vidimage = '/images/video-1.jpg';

type VideoSectionProps = {
  /** Background image for the strip */
  bgImage?: string;
  /** YouTube video id */
  videoId?: string;
};

export default function VideoSection({
  bgImage = `${vidimage}`,
  videoId = '7e90gBu4pas',
}: VideoSectionProps) {
  const [open, setOpen] = useState(false);

  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section id="video-1">
      {/* Single full-bleed background strip */}

          {/* Background Image */}
          <img
            src={bgImage}
            alt=""
          />

          {/* Optional subtle dark overlay so the play button pops */}
          <div className="video-overlay" />

          {/* Centered Play Button */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Play video"
            className="play-button-container"
          >
            <motion.span
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              viewport={{ once: true }}
              className="play-button"
            >
              <Play className="play-icon" />
            </motion.span>
          </button>


      {/* Lightbox / Popup */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="video-modal"
            className="video-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="video-modal-backdrop" onClick={() => setOpen(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              className="video-modal-content"
              initial={{ y: 20, scale: 0.98, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 10, scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <div className="video-wrapper">
                <iframe
                  src={embedUrl}
                  title="Salon Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <button
                onClick={() => setOpen(false)}
                aria-label="Close video"
                className="video-close-button"
              >
                <X className="video-close-icon" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}