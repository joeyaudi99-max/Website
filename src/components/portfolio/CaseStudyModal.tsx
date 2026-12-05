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
    // Scroll down moves the card up, the same way a page scrolls.
    return (1 - open) * 28 - dragged * 0.38;
  });
  const cardOpacity = useTransform([enter, pull], ([entered, pulled]) => {
    const open = Number(entered);
    const fade = 1 - Math.min(Math.abs(Number(pulled)) / (DISMISS_THRESHOLD + 140), 1);
    return open * fade;
  });
  const shadeOpacity = useTransform([enter, pull], ([entered, pulled]) => {
    const open = Number(entered);
    const fade = 1 - Math.min(Math.abs(Number(pulled)) / (DISMISS_THRESHOLD + 140), 1) * 0.85;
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

  // Scroll down carries the card upward. A pause eases it back. It only leaves after a longer travel.
  useEffect(() => {
    if (!isOpen) return;

    const content = contentRef.current;
    let armed = false;
    let closing = false;
    let touching = false;
    let target = 0;
    let shown = 0;
    let raf = 0;
    let idleTimer = 0;
    let lastTouchY = 0;
    let lastDelta = 0;
    let lastPointerAt = 0;
    let lastScrollY = window.scrollY;
    const armTimer = window.setTimeout(() => {
      armed = true;
    }, 350);

    const insideCard = (targetNode: EventTarget | null) =>
      !!content && targetNode instanceof Node && content.contains(targetNode);

    const wheelPixels = (event: WheelEvent) => {
      if (event.deltaMode === 1) return event.deltaY * 16;
      if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
      return event.deltaY;
    };

    const tick = () => {
      const diff = target - shown;
      const returning = !closing && target === 0;
      const rate = closing ? 0.22 : returning ? 0.28 : 0.2;
      shown += diff * rate;
      if (Math.abs(diff) < 0.6) shown = target;
      pull.set(shown);
      if (Math.abs(target - shown) >= 0.6) {
        raf = requestAnimationFrame(tick);
        return;
      }
      raf = 0;
      if (closing) onClose();
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const easeHome = () => {
      if (closing) return;
      target = 0;
      kick();
    };

    const beginClose = () => {
      if (closing) return;
      closing = true;
      window.clearTimeout(idleTimer);
      const direction = target >= 0 ? 1 : -1;
      target = direction * (DISMISS_THRESHOLD + 140);
      kick();
      window.setTimeout(() => onClose(), 460);
    };

    const scheduleIdle = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (!touching) easeHome();
      }, 320);
    };

    const addPull = (delta: number) => {
      if (!armed || closing || lightboxIndex !== null || delta === 0) return;
      window.clearTimeout(idleTimer);
      lastPointerAt = performance.now();
      lastDelta = delta;
      // Continue from the card's current position so a pause does not snap it.
      if (Math.abs(target - shown) > 10) target = shown;
      target = Math.max(-DISMISS_THRESHOLD * 1.05, Math.min(DISMISS_THRESHOLD * 1.05, target + delta));
      kick();
      if (Math.abs(target) >= DISMISS_THRESHOLD) {
        beginClose();
        return;
      }
      if (!touching) scheduleIdle();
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
      if (!pastEdge) return;
      event.preventDefault();
      addPull(pixels);
    };

    const onTouchStart = (event: TouchEvent) => {
      touching = true;
      window.clearTimeout(idleTimer);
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

    const onTouchEnd = () => {
      touching = false;
      if (closing) return;
      const flung = Math.abs(target) > DISMISS_THRESHOLD * 0.62 && Math.sign(lastDelta) === Math.sign(target) && Math.abs(lastDelta) > 12;
      if (flung) {
        beginClose();
        return;
      }
      easeHome();
    };

    const onScroll = (event: Event) => {
      if (!armed || closing || lightboxIndex !== null) return;
      if (insideCard(event.target)) return;
      const nextY = window.scrollY;
      const delta = nextY - lastScrollY;
      lastScrollY = nextY;
      if (Math.abs(delta) < 1) return;
      if (performance.now() - lastPointerAt < 90) return;
      addPull(delta);
    };

    window.addEventListener('wheel', onWheel, { passive: false, capture: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true, capture: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });
    window.addEventListener('touchend', onTouchEnd, { capture: true });
    window.addEventListener('touchcancel', onTouchEnd, { capture: true });
    window.addEventListener('scroll', onScroll, true);

    return () => {
      closing = true;
      window.clearTimeout(armTimer);
      window.clearTimeout(idleTimer);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('wheel', onWheel, { capture: true } as EventListenerOptions);
      window.removeEventListener('touchstart', onTouchStart, { capture: true } as EventListenerOptions);
      window.removeEventListener('touchmove', onTouchMove, { capture: true } as EventListenerOptions);
      window.removeEventListener('touchend', onTouchEnd, { capture: true } as EventListenerOptions);
      window.removeEventListener('touchcancel', onTouchEnd, { capture: true } as EventListenerOptions);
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
