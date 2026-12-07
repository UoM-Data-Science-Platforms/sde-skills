import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import slidesData from '../data/forge_slides.json';
import './ForgeSlidesModal.css';

const SECTIONS = [
  { label: 'Day 1: Foundations & Connections', slide: 1 },
  { label: 'Session 1: Team Science & RTP Framework', slide: 32 },
  { label: 'Session 2: TREs Introduction & Concepts', slide: 52 },
  { label: 'Session 3: Build & Change a Mini TRE', slide: 96 },
  { label: 'Parallel A: KID: CARECTL in Docker', slide: 135 },
  { label: 'Parallel B: Data Engineering & TREs', slide: 137 },
  { label: 'Parallel C: GPUs in AI Infrastructure', slide: 196 },
  { label: 'Day 3: From Forge to Future', slide: 290 },
];

export default function ForgeSlidesModal({ base = '/', initialOpen = false }) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = slidesData.slides || [];
  const total = slides.length;
  const currentSlide = slides[currentIndex] || null;

  const normalizedBase = useMemo(
    () => (base.endsWith('/') ? base : `${base}/`),
    [base]
  );

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((i) => Math.min(total - 1, i + 1));
  }, [total]);

  const jumpToSlide = useCallback(
    (slideNumber) => {
      const clamped = Math.max(1, Math.min(total, slideNumber));
      setCurrentIndex(clamped - 1);
    },
    [total]
  );

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramSlide = Number(params.get('slide'));
    if (Number.isFinite(paramSlide) && paramSlide >= 1) {
      jumpToSlide(paramSlide);
      setIsOpen(true);
    }
  }, [jumpToSlide]);

  useEffect(() => {
    const handleOpenSlide = (e) => {
      const targetSlide = Number(e?.detail?.slide);
      if (Number.isFinite(targetSlide) && targetSlide >= 1) {
        jumpToSlide(targetSlide);
      }
      setIsOpen(true);
    };

    window.addEventListener('forge-open-slide', handleOpenSlide);
    return () => window.removeEventListener('forge-open-slide', handleOpenSlide);
  }, [jumpToSlide]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeModal();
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
  }, [isOpen, closeModal, goPrev, goNext]);

  // Preload adjacent slides for snappy navigation
  useEffect(() => {
    if (!isOpen || !total) return;
    [currentIndex - 1, currentIndex + 1].forEach((idx) => {
      if (idx >= 0 && idx < total) {
        const img = new Image();
        img.src = `${normalizedBase}${slides[idx].image}`;
      }
    });
  }, [isOpen, currentIndex, total, slides, normalizedBase]);

  const activeSectionSlide = useMemo(() => {
    const currentNum = currentIndex + 1;
    let match = SECTIONS[0].slide;
    for (const sec of SECTIONS) {
      if (currentNum >= sec.slide) match = sec.slide;
    }
    return match;
  }, [currentIndex]);

  const modalContent =
    isOpen && currentSlide ? (
      <div
        className="forge-slides-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="SDE Forge 2026 Slideshow"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="forge-slides-modal">
          {/* Top toolbar */}
          <header className="forge-slides-header">
            <div className="forge-slides-header-left">
              <span className="forge-slides-counter">
                Slide {currentSlide.index} / {total}
              </span>
              {currentSlide.title && (
                <h2 className="forge-slides-title" title={currentSlide.title}>
                  {currentSlide.title.replace(/\s+/g, ' ')}
                </h2>
              )}
            </div>

            <div className="forge-slides-header-actions">
              <label className="visually-hidden" htmlFor="forge-section-select">
                Jump to section
              </label>
              <select
                id="forge-section-select"
                className="forge-slides-select"
                value={activeSectionSlide}
                onChange={(e) => jumpToSlide(Number(e.target.value))}
              >
                {SECTIONS.map((sec) => (
                  <option key={sec.slide} value={sec.slide}>
                    {sec.label} (p.{sec.slide})
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="forge-slides-close"
                onClick={closeModal}
                aria-label="Close slideshow"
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
          </header>

          {/* Slide on top */}
          <div className="forge-slides-stage">
            <button
              type="button"
              className="forge-slides-nav forge-slides-nav--prev"
              onClick={goPrev}
              disabled={currentIndex === 0}
              aria-label="Previous slide"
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

            <div className="forge-slides-image-wrap">
              <img
                src={`${normalizedBase}${currentSlide.image}`}
                alt={
                  currentSlide.title
                    ? currentSlide.title.replace(/\s+/g, ' ')
                    : `Slide ${currentSlide.index}`
                }
                className="forge-slides-image"
              />
            </div>

            <button
              type="button"
              className="forge-slides-nav forge-slides-nav--next"
              onClick={goNext}
              disabled={currentIndex === total - 1}
              aria-label="Next slide"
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
          </div>

          {/* Mobile prev/next bar */}
          <div className="forge-slides-mobile-nav">
            <button
              type="button"
              className="forge-slides-mobile-btn"
              onClick={goPrev}
              disabled={currentIndex === 0}
            >
              &larr; Prev
            </button>
            <span className="forge-slides-mobile-count">
              {currentSlide.index} / {total}
            </span>
            <button
              type="button"
              className="forge-slides-mobile-btn"
              onClick={goNext}
              disabled={currentIndex === total - 1}
            >
              Next &rarr;
            </button>
          </div>

          {/* Speaker notes below */}
          <section
            className="forge-slides-notes"
            aria-label="Presenter notes"
          >
            <div className="forge-slides-notes-header">
              <span className="forge-slides-notes-label">Presenter Notes</span>
              <span className="forge-slides-notes-hint">
                Use &larr; / &rarr; keys to navigate &middot; Esc to close
              </span>
            </div>
            {currentSlide.notes ? (
              <div className="forge-slides-notes-body">{currentSlide.notes}</div>
            ) : (
              <div className="forge-slides-notes-empty">
                No presenter notes for this slide.
              </div>
            )}
          </section>
        </div>
      </div>
    ) : null;

  return (
    <div className="forge-slides-launcher">
      <button
        type="button"
        className="btn btn-primary d-inline-flex align-items-center gap-2"
        onClick={() => setIsOpen(true)}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
        <span>Launch Slideshow</span>
      </button>

      <a
        href={`${normalizedBase}${slidesData.slidesPdf}`}
        download="forge_26_slides.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline-primary d-inline-flex align-items-center gap-2"
      >
        <span>Slides PDF</span>
      </a>

      <a
        href={`${normalizedBase}${slidesData.slidesAndNotesPdf}`}
        download="forge_26_slides_and_notes.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline-primary d-inline-flex align-items-center gap-2"
      >
        <span>Slides &amp; Notes PDF</span>
      </a>

      {typeof document !== 'undefined' && modalContent
        ? createPortal(modalContent, document.body)
        : null}
    </div>
  );
}
