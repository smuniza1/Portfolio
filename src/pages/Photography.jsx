import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import "./Home.css";
import "./Photography.css";
import { CloseIcon, NextIcon, PrevIcon } from "../components/LightboxIcons";
import useLightboxSwipe from "../components/useLightboxSwipe";

/**
 * Every photo, in the order it appears. Photos from the same event sit
 * together. `alt` is only for screen readers; no text is shown on the page.
 * To add a photo, add a line here.
 */
const events = [
  {
    alt: "Global Cyber Innovation Summit 2025",
    files: [
      "global-cyber-may-25.jpeg",
      "global-cyber-may-25-2.jpeg",
      "global-cyber-may-25-3.jpeg",
      "global-cyber-may-25-4.jpeg",
      "global-cyber-5.jpeg",
    ],
  },
  { alt: "OODAcon 2024", files: ["ooda-24-1.jpeg", "ooda-24-2.jpeg", "ooda-24-3.jpeg"] },
  { alt: "ICVF 2024", files: ["icvf-24-1.jpg", "icvf-24-2.jpg", "icvf-24-3.jpg", "icvf-24-4.jpg"] },
];

const photos = events.flatMap((event) =>
  event.files.map((file, i) => ({
    src: `/images/Photography/${file}`,
    alt: `${event.alt}, photo ${i + 1}`,
  }))
);

export default function Photography({ openNav }) {
  const [openIndex, setOpenIndex] = useState(null);
  const total = photos.length;
  const current = openIndex === null ? null : photos[openIndex];

  const close = () => setOpenIndex(null);
  const showPrev = () => setOpenIndex((i) => (i - 1 + total) % total);
  const showNext = () => setOpenIndex((i) => (i + 1) % total);
  // phones: swipe left/right to move between images
  const { swipeHandlers, swipeStyle } = useLightboxSwipe({
    onPrev: showPrev,
    onNext: showNext,
    enabled: openIndex !== null && total > 1,
  });

  // keyboard: Escape closes, arrows move
  useEffect(() => {
    if (openIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex]);

  return (
    <div className="home-page photography-page">
      <SiteHeader openNav={openNav} />

      <main id="top" className="home-container home-main photography-main">
        <div className="photography-title-block">
          <h1 className="photography-title">Photography</h1>
          <p className="photography-intro">
            Event photography from conferences and summits.
          </p>
        </div>

        <section className="photography-grid" aria-label="Photography gallery">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className="photography-tile"
              onClick={() => setOpenIndex(index)}
              aria-label={`View larger: ${photo.alt}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" className="photography-tile-image" />
            </button>
          ))}
        </section>
      </main>

      <SiteFooter />

      {current && (
        <div
          className="photography-lightbox"
          {...swipeHandlers}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}
        >
          <button type="button" className="photography-lightbox-close lightbox-button" onClick={close} aria-label="Close">
            <CloseIcon />
          </button>
          <button
            type="button"
            className="photography-lightbox-arrow photography-lightbox-arrow--prev lightbox-button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photo"
          >
            <PrevIcon />
          </button>
          <button
            type="button"
            className="photography-lightbox-arrow photography-lightbox-arrow--next lightbox-button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
          >
            <NextIcon />
          </button>
          <img
            src={current.src}
            alt={current.alt}
            className="photography-lightbox-image"
            style={swipeStyle}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}