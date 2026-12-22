import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import "../Home.css";
import "./Graphics.css";
import { CloseIcon, NextIcon, PrevIcon } from "../../components/LightboxIcons";
import useLightboxSwipe from "../../components/useLightboxSwipe";

/**
 * One thumbnail per project. Clicking a thumbnail opens that project's images.
 *   name    shown under a brand thumbnail
 *   type    (brand projects) short label shown to the right of the name, e.g. "Packaging"
 *   cover   the image shown in the grid
 *   page    (optional) a page of its own, e.g. "/graphics/lost-in-frenchlation".
 *           When set, clicking the thumbnail goes to that page instead of opening the images
 *   images  everything shown when the project is opened. An item can be a video:
 *           { src: "/videos/my-video.mp4", alt: "...", video: true, poster: "/images/still.jpg" }
 *           (poster is optional: the picture shown before the video plays)
 *   section which heading it sits under (a key from `sections` below)
 */
const projects = [
  {
    id: "lost-in-frenchlation",
    section: "brand",
    name: "Lost in Frenchlation",
    type: "Social media & Tickets",
    page: "/graphics/lost-in-frenchlation",
    cover: "/images/LIF-thumbnail.jpg",
    images: [
      { src: "/images/lif-social-1.jpeg", alt: "Lost in Frenchlation social post" },
      { src: "/images/lif-social-2.jpeg", alt: "Lost in Frenchlation social post" },
      { src: "/images/lif-social-3.jpeg", alt: "Lost in Frenchlation social post" },
      { src: "/images/lif-social-4.jpeg", alt: "Lost in Frenchlation social post" },
      { src: "/images/lif-story-5.png", alt: "Lost in Frenchlation story post" },
    ],
  },
  {
    id: "mamas-ny-style-pizza",
    section: "brand",
    name: "Mama's NY Style Pizza",
    type: "Logo & mural",
    page: "/graphics/mamas-ny-style-pizza",
    cover: "/images/mamas-ny-style-pizza-thumbnail.jpg",
    images: [
      { src: "/images/mamas-pizza.jpg", alt: "Mama's NY Style Pizza logo" },
      { src: "/images/mural-full.jpg", alt: "Mama's NY Style Pizza mural" },
      { src: "/images/mural-onion.jpeg", alt: "Onion mural panel" },
      { src: "/images/mural-pepper.jpeg", alt: "Bell pepper mural panel" },
      { src: "/images/mural-tomato.jpeg", alt: "Tomato mural panel" },
      { src: "/images/mural-mushroom.jpeg", alt: "Mushroom mural panel" },
    ],
  },
  {
    id: "music-pops",
    section: "brand",
    name: "Music Pops",
    type: "Concept Packaging",
    page: "/graphics/music-pops",
    cover: "/images/music-pops-thumbnail.png",
    images: [
      { src: "/images/music-pops-box-design.png", alt: "Music Pops box design" },
      { src: "/images/music-pops-katy-front.png", alt: "Music Pops Bomb Pop wrapper" },
      { src: "/images/music-pops-brent-front.png", alt: "Music Pops Orange wrapper" },
      { src: "/images/music-pops-sza-front.png", alt: "Music Pops Tutti Fruity wrapper" },
      { src: "/images/music-pops-nicki-front.png", alt: "Music Pops Blue Raspberry wrapper" },
    ],
  },
  {
    id: "saiyr",
    section: "brand",
    name: "Saiyr Paper Co.",
    type: "Web Design & Illustration",
    page: "/graphics/saiyr",
    cover: "/images/saiyr-thumbnail.png",
    images: [
      { src: "/images/saiyr-thumbnail.png", alt: "Saiyr thumbnail" },
    ],
  },
  {
    id: "posters",
    section: "other",
    name: "Posters",
    cover: "/images/poetry-slam-1-full.jpg",
    images: [
      { src: "/images/poetry-slam-1-full.jpg", alt: "Poetry Slam poster" },
      { src: "/images/video-snack-full.jpg", alt: "Video Snack poster" },
      { src: "/images/poetry-slam-2-full.png", alt: "Poetry Slam poster" },
      { src: "/images/paul-thek-full.jpg", alt: "Paul Thek poster" },
    ],
  },
  // To add your video to the "Other" gallery, remove the // from the lines below
  // and change the file name to match yours (the file goes in public/videos/).
   {
     id: "feudies-motion-graphic",
     section: "other",
     name: "Feudies Motion Graphic",
     cover: "/videos/final-feudies-motion-graphic.mp4",
     images: [{ src: "/videos/final-feudies-motion-graphic.mp4", alt: "Feudies Motion Graphic", video: true }],
   },
   {
    id: "yep-song-cover",
     section: "other",
     name: "Yep Song Cover",
     cover: "/images/yep-cover-full.jpg",
     images: [{ src: "/images/yep-cover-full.jpg", alt: "Yep Song Cover"}],
   }
];

/**
 * The headings on the page, in order. A project shows under the one matching its `section`.
 *   layout  "projects": one cropped thumbnail per project (click opens that project)
 *           "gallery":  every image from every project, uncropped, side by side
 */
const sections = [
  { key: "brand", title: "Brand Projects", layout: "projects" },
  { key: "other", title: "Other", layout: "gallery" },
];

export default function Graphics({ openNav }) {
  // what the lightbox is showing: { title, images } or null when closed
  const [lightbox, setLightbox] = useState(null);
  const [openIndex, setOpenIndex] = useState(0); // index into lightbox.images

  const gallery = lightbox ? lightbox.images : null;
  const current = gallery ? gallery[openIndex] : null;

  const open = (title, images, index = 0) => {
    setLightbox({ title, images });
    setOpenIndex(index);
  };
  const close = () => setLightbox(null);
  const showPrev = () => setOpenIndex((i) => (i - 1 + gallery.length) % gallery.length);
  const showNext = () => setOpenIndex((i) => (i + 1) % gallery.length);
  // phones: swipe left/right to move between images
  const { swipeHandlers, swipeStyle } = useLightboxSwipe({
    onPrev: showPrev,
    onNext: showNext,
    enabled: Boolean(gallery && gallery.length > 1),
  });

  // keyboard: Escape closes, arrows move
  useEffect(() => {
    if (lightbox === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, gallery]);

  return (
    <div className="home-page graphics-page">
      <SiteHeader openNav={openNav} />

      <main id="top" className="home-container home-main graphics-main">
        <div className="graphics-title-block">
          <h1 className="graphics-title">Graphic Design</h1>
        </div>

        {sections.map((section) => {
          const items = projects.filter((project) => project.section === section.key);
          if (items.length === 0) return null;

          // gallery layout: every image and video from this section's projects, in order
          const galleryImages = items.flatMap((project) => project.images);
          // videos play right in the gallery, so the lightbox only steps through pictures
          const galleryPhotos = galleryImages.filter((image) => !image.video);

          return (
            <section
              key={section.key}
              className="graphics-section"
              aria-labelledby={`graphics-section-${section.key}`}
            >
              <div className="graphics-section-header">
                <h2 id={`graphics-section-${section.key}`} className="home-pill directory-card-header">
                  {section.title}
                </h2>
              </div>

              {section.layout === "gallery" ? (
                <div className="graphics-gallery">
                  {galleryImages.map((image) =>
                    image.video ? (
                      <div key={image.src} className="graphics-gallery-tile graphics-gallery-tile--video">
                        <video
                          src={image.src}
                          poster={image.poster}
                          controls
                          playsInline
                          preload="metadata"
                          aria-label={image.alt}
                          className="graphics-gallery-image"
                        />
                      </div>
                    ) : (
                      <button
                        key={image.src}
                        type="button"
                        className="graphics-gallery-tile"
                        onClick={() => open(section.title, galleryPhotos, galleryPhotos.indexOf(image))}
                        aria-label={`View larger: ${image.alt}`}
                      >
                        <img src={image.src} alt={image.alt} loading="lazy" className="graphics-gallery-image" />
                      </button>
                    )
                  )}
                </div>
              ) : (
                <div className="graphics-grid">
                  {items.map((project) => {
                    // image on top, name + type underneath
                    const tileContent = (
                      <>
                        <span className="graphics-tile">
                          <img src={project.cover} alt="" loading="lazy" className="graphics-tile-image" />
                        </span>
                        <span className="graphics-card-text">
                          <span className="graphics-card-name">{project.name}</span>
                          {project.type && (
                            <span className="home-label graphics-card-type">{project.type}</span>
                          )}
                        </span>
                      </>
                    );

                    // projects with their own page link there; the rest open in the viewer
                    return project.page ? (
                      <Link
                        key={project.id}
                        to={project.page}
                        className="graphics-card"
                      >
                        {tileContent}
                      </Link>
                    ) : (
                      <button
                        key={project.id}
                        type="button"
                        className="graphics-card"
                        onClick={() => open(project.name, project.images)}
                      >
                        {tileContent}
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </main>

      <SiteFooter />

      {current && (
        <div
          className="graphics-lightbox"
          {...swipeHandlers}
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.title} images`}
          onClick={close}
        >
          <button type="button" className="graphics-lightbox-close lightbox-button" onClick={close} aria-label="Close">
            <CloseIcon />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                className="graphics-lightbox-arrow graphics-lightbox-arrow--prev lightbox-button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
              >
                <PrevIcon />
              </button>
              <button
                type="button"
                className="graphics-lightbox-arrow graphics-lightbox-arrow--next lightbox-button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
              >
                <NextIcon />
              </button>
            </>
          )}

          {current.video ? (
            <video
              key={current.src}
              src={current.src}
              poster={current.poster}
              controls
              autoPlay
              playsInline
              aria-label={current.alt}
              className="graphics-lightbox-image"
            style={swipeStyle}
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img
              src={current.src}
              alt={current.alt}
              className="graphics-lightbox-image"
            style={swipeStyle}
              onClick={(e) => e.stopPropagation()}
            />
          )}
        </div>
      )}
    </div>
  );
}