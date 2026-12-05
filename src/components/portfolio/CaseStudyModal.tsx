import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import styles from './CaseStudyModal.module.css';

const DISMISS_THRESHOLD = 190;

export interface CaseStudyData {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  challenge: string;
  solution: string;
  impact: string[];
  tools: string[];
  images: string[];
  thesisLink?: string;
}

interface CaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseStudy: CaseStudyData | null;
}

const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ isOpen, onClose, caseStudy }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const enter = useMotionValue(0);
  const pull = useMotionValue(0);
  const cardY = useTransform([enter, pull], ([entered, pulled]) => {
    const open = Number(entered);
    const dragged = Number(pulled);
    return (1 - open) * 28 + dragged * 0.34;
  });
  const cardOpacity = useTransform([enter, pull], ([entered, pulled]) => {
    const open = Number(entered);
    const fade = 1 - Math.min(Math.abs(Number(pulled)) / DISMISS_THRESHOLD, 1) * 0.82;
    return open * fade;
  });
  const shadeOpacity = useTransform([enter, pull], ([entered, pulled]) => {
    const open = Number(entered);
    const fade = 1 - Math.min(Math.abs(Number(pulled)) / DISMISS_THRESHOLD, 1) * 0.55;
    return open * fade;
  });

  const images = caseStudy?.images ?? [];

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(() => setLightboxIndex(i => (i !== null ? Math.max(i - 1, 0) : null)), []);
  const nextImage = useCallback(() => setLightboxIndex(i => (i !== null ? Math.min(i + 1, images.length - 1) : null)), [images.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, nextImage, prevImage, closeLightbox]);

  // Reset lightbox when modal closes
  useEffect(() => {
    if (!isOpen) setLightboxIndex(null);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      enter.set(0);
      pull.set(0);
      return;
    }
    const controls = animate(enter, 1, { duration: 0.34, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [isOpen, enter, pull, caseStudy?.id]);

  // A short scroll tugs the card. It eases back if you stop, and fades out only after some travel.
  useEffect(() => {
    if (!isOpen) return;

    const content = contentRef.current;
    let armed = false;
    let closing = false;
    let pullAmount = 0;
    let releaseTimer = 0;
    let releaseAnim: { stop: () => void } | null = null;
    let lastTouchY = 0;
    let lastScrollY = window.scrollY;
    const armTimer = window.setTimeout(() => {
      armed = true;
    }, 350);

    const insideCard = (target: EventTarget | null) =>
      !!content && target instanceof Node && content.contains(target);

    const wheelPixels = (event: WheelEvent) => {
      if (event.deltaMode === 1) return event.deltaY * 16;
      if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
      return event.deltaY;
    };

    const stopRelease = () => {
      releaseAnim?.stop();
      releaseAnim = null;
      window.clearTimeout(releaseTimer);
    };

    const syncPull = (next: number) => {
      pullAmount = next;
      pull.set(next);
    };

    const finishClose = () => {
      if (closing) return;
      closing = true;
      stopRelease();
      const direction = pullAmount >= 0 ? 1 : -1;
      releaseAnim = animate(pull, direction * (DISMISS_THRESHOLD + 90), {
        duration: 0.34,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (value) => {
          pullAmount = value;
        },
        onComplete: () => onClose()
      });
    };

    const scheduleRelease = () => {
      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(() => {
        if (closing) return;
        releaseAnim = animate(pull, 0, {
          type: 'spring',
          stiffness: 260,
          damping: 28,
          onUpdate: (value) => {
            pullAmount = value;
          }
        });
      }, 160);
    };

    const addPull = (delta: number) => {
      if (!armed || closing || lightboxIndex !== null || delta === 0) return;
      stopRelease();
      const next = Math.max(-DISMISS_THRESHOLD * 1.2, Math.min(DISMISS_THRESHOLD * 1.2, pullAmount + delta));
      syncPull(next);
      if (Math.abs(next) >= DISMISS_THRESHOLD) {
        finishClose();
        return;
      }
      scheduleRelease();
    };

    const onWheel = (event: WheelEvent) => {
      if (!armed || closing || lightboxIndex !== null) return;
      const card = contentRef.current;
      const pixels = wheelPixels(event);
      if (!card || !insideCard(event.target)) {
        event.preventDefault();
        addPull(pixels);
        return;
      }
      const atTop = card.scrollTop <= 0;
      const atBottom = card.scrollTop + card.clientHeight >= card.scrollHeight - 1;
      const pastEdge = (pixels < 0 && atTop) || (pixels > 0 && atBottom);
      if (pastEdge) {
        event.preventDefault();
        addPull(pixels);
      } else if (pullAmount !== 0) {
        syncPull(0);
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      lastTouchY = event.touches[0]?.clientY ?? lastTouchY;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!armed || closing || lightboxIndex !== null) return;
      const y = event.touches[0]?.clientY;
      if (y == null) return;
      const delta = lastTouchY - y;
      lastTouchY = y;
      const card = contentRef.current;
      if (card && insideCard(event.target)) {
        const atTop = card.scrollTop <= 0;
        const atBottom = card.scrollTop + card.clientHeight >= card.scrollHeight - 1;
        const pastEdge = (delta < 0 && atTop) || (delta > 0 && atBottom);
        if (!pastEdge) return;
      }
      event.preventDefault();
      addPull(delta);
    };

    const onScroll = (event: Event) => {
      if (!armed || closing || lightboxIndex !== null) return;
      if (insideCard(event.target)) return;
      const nextY = window.scrollY;
      const delta = nextY - lastScrollY;
      lastScrollY = nextY;
      if (Math.abs(delta) < 1) return;
      addPull(delta);
    };

    window.addEventListener('wheel', onWheel, { passive: false, capture: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true, capture: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });
    window.addEventListener('scroll', onScroll, true);

    return () => {
      closing = true;
      window.clearTimeout(armTimer);
      stopRelease();
      window.removeEventListener('wheel', onWheel, { capture: true } as EventListenerOptions);
      window.removeEventListener('touchstart', onTouchStart, { capture: true } as EventListenerOptions);
      window.removeEventListener('touchmove', onTouchMove, { capture: true } as EventListenerOptions);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [isOpen, onClose, lightboxIndex, pull]);

  if (!caseStudy) return null;

  return createPortal(
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.modalOverlay}
            style={{ opacity: shadeOpacity }}
            exit={{ opacity: 0, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
            onClick={onClose}
          >
            <motion.div
              ref={contentRef}
              role="dialog"
              aria-modal="true"
              className={styles.modalContent}
              style={{ y: cardY, opacity: cardOpacity }}
              initial={{ scale: 0.97 }}
              animate={{ scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98, transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] } }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className={styles.closeButton} onClick={onClose} aria-label="Close modal">
                <i className="fas fa-times"></i>
              </button>

              <div className={styles.modalHeader}>
                <h2 className={styles.modalTitle}>{caseStudy.title}</h2>
                <p className={styles.modalSubtitle}>{caseStudy.subtitle}</p>
              </div>

              {/* Images Gallery */}
              {images.length > 0 && (
                <div className={styles.imagesGallery}>
                  {images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`${caseStudy.title} - ${index + 1}`}
                      className={styles.galleryImage}
                      loading="lazy"
                      onClick={() => setLightboxIndex(index)}
                    />
                  ))}
                </div>
              )}

              <div className={styles.modalBody}>
                <div className={styles.section}>
                  <h3>Role</h3>
                  <p>{caseStudy.role}</p>
                </div>

                <div className={styles.section}>
                  <h3>Challenge</h3>
                  <p>{caseStudy.challenge}</p>
                </div>

                <div className={styles.section}>
                  <h3>Solution</h3>
                  <p>{caseStudy.solution}</p>
                </div>

                <div className={styles.section}>
                  <h3>Impact & Results</h3>
                  <ul className={styles.impactList}>
                    {caseStudy.impact.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.section}>
                  <h3>Tools & Technologies</h3>
                  <div className={styles.toolsList}>
                    {caseStudy.tools.map((tool, index) => (
                      <span key={index} className={styles.toolBadge}>{tool}</span>
                    ))}
                  </div>
                </div>

                {caseStudy.thesisLink && (
                  <div className={styles.section}>
                    <a
                      href={caseStudy.thesisLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.thesisLink}
                    >
                      <i className="fas fa-book-open"></i>
                      Read Full Thesis →
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox — renders above the case study modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className={styles.lightboxOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
          >
            <motion.img
              key={lightboxIndex}
              src={images[lightboxIndex]}
              alt={`${caseStudy.title} - ${lightboxIndex + 1}`}
              className={styles.lightboxImage}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              draggable={false}
            />

            {/* Close button */}
            <button
              className={styles.lightboxClose}
              onClick={closeLightbox}
              aria-label="Close image"
            >
              <i className="fas fa-times"></i>
            </button>

            {/* Prev arrow */}
            {lightboxIndex > 0 && (
              <button
                className={`${styles.lightboxArrow} ${styles.lightboxArrowLeft}`}
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                aria-label="Previous image"
              >
                <i className="fas fa-chevron-left"></i>
              </button>
            )}

            {/* Next arrow */}
            {lightboxIndex < images.length - 1 && (
              <button
                className={`${styles.lightboxArrow} ${styles.lightboxArrowRight}`}
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                aria-label="Next image"
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            )}

            {/* Counter */}
            {images.length > 1 && (
              <div className={styles.lightboxCounter}>
                {lightboxIndex + 1} / {images.length}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
};

export default CaseStudyModal;
