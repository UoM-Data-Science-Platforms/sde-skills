import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './RetreatGallery.css';

export default function RetreatGallery({ photos = [], base = '/' }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartXRef = useRef(null);
  const touchStartYRef = useRef(null);

  const total = photos.length;
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < total;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  const normalizedBase = useMemo(
    () => (base.endsWith('/') ? base : `${base}/`),
    [base]
  );

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((i) => (i === null ? 0 : (i - 1 + total) % total));
  }, [total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((i) => (i === null ? 0 : (i + 1) % total));
  }, [total]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeLightbox, goPrev, goNext]);

  useEffect(() => {
    if (!isOpen || total <= 1) return;
    const prevIdx = (activeIndex - 1 + total) % total;
    const nextIdx = (activeIndex + 1) % total;
    [prevIdx, nextIdx].forEach((idx) => {
      const img = new Image();
      img.src = `${normalizedBase}${photos[idx].src}`;
    });
  }, [isOpen, activeIndex, total, photos, normalizedBase]);

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (
      touchStartXRef.current === null ||
      touchStartYRef.current === null ||
      e.changedTouches.length !== 1
    ) {
      return;
    }

    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  if (total === 0) {
    return (
      <p className="retreat-gallery-empty">
        Photos from the retreat will be added here soon.
      </p>
    );
  }

  const lightbox =
    isOpen && activePhoto ? (
      <div
        className="retreat-lightbox-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Retreat photo viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <div className="retreat-lightbox-topbar">
          <span className="retreat-lightbox-counter">
            {activeIndex + 1} / {total}
          </span>
          <button
            type="button"
            className="retreat-lightbox-close"
            onClick={closeLightbox}
            aria-label="Close photo viewer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div
          className="retreat-lightbox-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          {total > 1 && (
            <button
              type="button"
              className="retreat-lightbox-nav retreat-lightbox-nav--prev"
              onClick={goPrev}
              aria-label="Previous photo"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          <img
            src={`${normalizedBase}${activePhoto.src}`}
            alt={activePhoto.alt}
            className="retreat-lightbox-image"
          />

          {total > 1 && (
            <button
              type="button"
              className="retreat-lightbox-nav retreat-lightbox-nav--next"
              onClick={goNext}
              aria-label="Next photo"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}
        </div>
      </div>
    ) : null;

  return (
    <>
      <div className="retreat-gallery-grid">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className="retreat-gallery-item"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${photo.alt}`}
          >
            <img
              src={`${normalizedBase}${photo.src}`}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
            />
          </button>
        ))}
      </div>

      {typeof document !== 'undefined' && lightbox
        ? createPortal(lightbox, document.body)
        : null}
    </>
  );
}
