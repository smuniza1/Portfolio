import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import "../Home.css";
import "./ProjectBrief.css";
import { CloseIcon, NextIcon, PrevIcon } from "../../components/LightboxIcons";
import useLightboxSwipe from "../../components/useLightboxSwipe";

/**
 * Shared layout for every brand project page (LIF.jsx, Mamas.jsx, MusicPops.jsx).
 * Each page passes in a `brief` object with its own words and images.
 * Change the look here (or in ProjectBrief.css) and every project page updates.
 *
 * brief = {
 *   title, cover: { src, alt },
 *   summary:  one sentence shown large next to the cover
 *   facts:    { audience, discipline, deliverables }   the same three facts on every
 *             project, shown under the summary (labels are set in FACTS below).
 *             A fact left empty shows a dash until you fill it in.
 *   objective?: { label, heading, paragraphs: [...] } (left out if missing)
 *   direction?: { label, heading, paragraphs?: [...] or points?: [{ title, text }],
 *                 inspiration?: { title?, paragraphs?, text?, href, label } } (left out if missing;
 *                 inspiration embeds the href page in a frame under the points, with a credit link)
 *   sections: [{                                     the image sections, in order
 *     label, heading, meta?,
 *     layout: "square"  (2-4 per row, cropped to squares)
 *           | "grid"    (2-4 per row, each image at its real shape)
 *           | "feature" (one image beside a short write-up: title + text)
 *           | "row"     (images side by side at the same height, nothing cropped;
 *                        give each image its shape as ratio: width / height, e.g. 3 / 2)
 *     images: [{ src, alt, caption?, href?, fit?, lightboxOnly? }],
 *       (embed: a page to show in a frame instead of a picture, e.g. an Instagram
 *        reel's ".../embed" address; give it no src. It plays in place and is skipped by the viewer)
 *       (lightboxOnly: [{ src, alt }] extra pictures shown only in the full-size viewer, e.g. the
 *        back of a wrapper. Clicking this image opens just it and these, not the rest of the page)   (href: clicking the image opens that link;
 *                                                       fit: "cover" fills its tile on the page, the
 *                                                       full-size viewer still shows the whole image)
 *     title?, text?,   (feature only)
 *     aspect?,         (feature only, e.g. "9 / 16" to crop to a story shape)
 *     wide?,           (feature only: true puts a wide image full width, text underneath)
 *     link?,           (feature only: { href, label } adds a button that opens a live site)
 *     browser?,        (feature only: { address } shows the image in a browser window like the
 *                       Web Design page, with that address in the bar; clicking opens `link`.
 *                       Add live: true to show the real site, scrollable, inside the window
 *                       instead of the screenshot)
 *     columns?,        (square / grid only: 1, 2 or 3 per row instead of four)
 *     aspect?,         (grid too: e.g. "9 / 16" crops every image to that shape)
 *     continues?,      (true: no heading of its own, sits right under the section before)
 *     subheading?,     (a black heading right above this section's images)
 *     intro?,          (a short line of text under the subheading, above the images)
 *     split?,          (true: subheading on the left, intro text on the right, like a
 *                       Direction write-up, with the images underneath)
 *     fit?,            ("contain": with `aspect`, shows each whole image inside an even tile)
 *   }]
 * }
 */
/* the facts every project shows, in this order */
const FACTS = [
  ["role", "Role"],
  ["audience", "Audience"],
  ["deliverables", "Deliverables"],
];

export default function ProjectBrief({ brief, openNav }) {
  const backTo = brief.backTo || { to: "/graphics", label: "Back to Graphic Design" };

  // every image on the page, in order, for the full-size viewer;
  // positions[section][i] is where each image on the page sits in allImages
  const allImages = [];
  const positions = brief.sections.map((section) =>
    section.images.map((image) => {
      if (image.embed) return -1; // embedded posts play in place, not in the viewer
      allImages.push(image);
      return allImages.length - 1;
    })
  );

  // what the viewer is stepping through: { images, index } or null when closed.
  // An image with `lightboxOnly` pictures (e.g. a wrapper's back) opens just its own set;
  // any other image steps through every image on the page.
  const [viewer, setViewer] = useState(null);
  const open = (index) => {
    const image = allImages[index];
    setViewer(
      image.lightboxOnly
        ? { images: [image, ...image.lightboxOnly], index: 0 }
        : { images: allImages, index }
    );
  };
  const openIndex = viewer === null ? null : viewer.index;
  const total = viewer === null ? 0 : viewer.images.length;
  const current = viewer === null ? null : viewer.images[viewer.index];

  const close = () => setViewer(null);
  const showPrev = () => setViewer((v) => ({ ...v, index: (v.index - 1 + v.images.length) % v.images.length }));
  const showNext = () => setViewer((v) => ({ ...v, index: (v.index + 1) % v.images.length }));
  // phones: swipe left/right to move between images
  const { swipeHandlers, swipeStyle } = useLightboxSwipe({
    onPrev: showPrev,
    onNext: showNext,
    enabled: total > 1,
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


  // an image with `href` opens that link (e.g. its Instagram post) in a new tab;
  // any other image opens in the full-size viewer
  const thumb = (image, index, extraClass) => {
    // an embedded post (e.g. an Instagram reel) plays right on the page
    if (image.embed) {
      return (
        <div
          className={`brief-thumb brief-thumb--embed ${extraClass}`}
          style={extraClass === "brief-thumb--shaped" ? { aspectRatio: image.aspect } : undefined}
        >
          <iframe src={image.embed} title={image.alt} loading="lazy" allowFullScreen />
        </div>
      );
    }
    const props = {
      className: `brief-thumb ${extraClass}${image.href ? " brief-thumb--link" : ""}`,
      style: extraClass === "brief-thumb--shaped" ? { aspectRatio: image.aspect } : undefined,
    };
    // an image's own fit ("cover" fills the tile, "contain" shows it whole) wins over its section's
    const img = (
      <img src={image.src} alt={image.alt} loading="lazy" style={image.fit ? { objectFit: image.fit } : undefined} />
    );
    return image.href ? (
      <a {...props} href={image.href} target="_blank" rel="noreferrer" aria-label={`${image.alt} (opens in a new tab)`}>
        {img}
      </a>
    ) : (
      <button {...props} type="button" onClick={() => open(index)} aria-label={`View larger: ${image.alt}`}>
        {img}
      </button>
    );
  };

  return (
    <div className="home-page brief-page">
      <SiteHeader openNav={openNav} />

      <main id="top" className="home-container home-main brief-main">
        {/* ── Title + dossier ── */}
        <section className="brief-intro" aria-label="Creative brief">
          <div className="brief-title-block">
            <div className="brief-title-row">
              <Link to={backTo.to} className="home-label brief-back-link">
                ← {backTo.label}
              </Link>
            </div>
            <h1 className="brief-title">{brief.title}</h1>
          </div>

          <div className="brief-dossier">
            <div className="brief-client-card">
              <div className="brief-client-cover">
                <img src={brief.cover.src} alt={brief.cover.alt} />
              </div>
            </div>

            <div className="brief-summary-card">
              <div className="brief-summary">
                <span className="home-label">Brief Summary</span>
                <p className="brief-summary-text">{brief.summary}</p>
              </div>

              <dl className="brief-facts">
                {FACTS.map(([key, label]) => (
                  <div className="brief-fact" key={key}>
                    <dt className="home-label">{label}</dt>
                    <dd className="brief-fact-value">{brief.facts[key] || "—"}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ── Objective + direction (only if the page has them) ── */}
        {(brief.objective || brief.direction) && (
          <section className="brief-breakdown" aria-label="Brief breakdown">
            {brief.objective && (
              <div className="brief-row">
                <div className="brief-row-heading">
                  <span className="home-label">{brief.objective.label}</span>
                  <h2 className="brief-row-title">{brief.objective.heading}</h2>
                </div>
                <div className="brief-row-body brief-prose">
                  {brief.objective.paragraphs.map((text, i) => (
                    <p key={i} className={i === 0 ? "" : "brief-muted"}>
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {brief.direction && !brief.direction.inspiration && (
              <div className="brief-row">
                <div className="brief-row-heading">
                  <span className="home-label">{brief.direction.label}</span>
                  <h2 className="brief-row-title">{brief.direction.heading}</h2>
                </div>
                <div className="brief-row-body">
                  {brief.direction.paragraphs && (
                    <div className="brief-prose">
                      {brief.direction.paragraphs.map((text, i) => (
                        <p key={i}>{text}</p>
                      ))}
                    </div>
                  )}
                  {brief.direction.points && (
                    <div className="brief-points">
                      {brief.direction.points.map((point) => (
                        <div className="brief-point" key={point.title}>
                          <h3 className="brief-point-title">{point.title}</h3>
                          <p className="brief-point-text">{point.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {/* ── Direction with an inspiration embed: label, then heading + paragraphs side by side, then the embed ── */}
        {brief.direction?.inspiration && (
          <section className="brief-section" aria-labelledby="brief-inspiration">
            <div className="brief-section-header brief-section-header--label-only">
              <div className="brief-section-title-group">
                <span className="home-label">{brief.direction.label}</span>
              </div>
            </div>
            <div className="brief-group-head">
              <h3 id="brief-inspiration" className="brief-subheading">
                {brief.direction.inspiration.title || "Inspiration"}
              </h3>
              <div className="brief-intro-text brief-intro-stack">
                {(brief.direction.inspiration.paragraphs || brief.direction.paragraphs || []).map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
                {brief.direction.inspiration.text && <p>{brief.direction.inspiration.text}</p>}
              </div>
            </div>
            <div className="brief-embed">
              <iframe
                src={brief.direction.inspiration.href}
                title={brief.direction.inspiration.label}
                loading="lazy"
              />
            </div>
            <a
              href={brief.direction.inspiration.href}
              target="_blank"
              rel="noreferrer"
              className="home-label brief-embed-link"
            >
              {brief.direction.inspiration.label} ↗
            </a>
          </section>
        )}

        {/* ── Image sections ── */}
        {brief.sections.map((section, sectionIndex) => {
          const at = positions[sectionIndex];
          const headingId = `brief-section-${sectionIndex}`;

          return (
            <section
              className={`brief-section${section.continues ? " brief-section--continues" : ""}`}
              aria-labelledby={section.heading || section.subheading ? headingId : undefined}
              key={headingId}
            >
              {!section.continues && (
                <div
                  className={`brief-section-header${section.heading ? "" : " brief-section-header--label-only"}`}
                >
                  <div className="brief-section-title-group">
                    <span className="home-label">{section.label}</span>
                    {section.heading && (
                      <h2 id={headingId} className="brief-section-title">
                        {section.heading}
                      </h2>
                    )}
                  </div>
                  {section.meta && <span className="home-label brief-meta">{section.meta}</span>}
                </div>
              )}
              {section.split ? (
                <div className="brief-group-head">
                  <h3 id={section.heading ? undefined : headingId} className="brief-subheading">
                    {section.subheading}
                  </h3>
                  {section.intro && <p className="brief-intro-text">{section.intro}</p>}
                </div>
              ) : (
                <>
                  {section.subheading && (
                    <h3 id={section.heading ? undefined : headingId} className="brief-subheading">
                      {section.subheading}
                    </h3>
                  )}
                  {section.intro && <p className="brief-intro-text">{section.intro}</p>}
                </>
              )}

              {section.layout === "feature" ? (
                <div className={`brief-feature${section.wide ? " brief-feature--wide" : ""}`}>
                  <figure className="brief-feature-media brief-figure">
                    {section.browser ? (
                      <div className="brief-browser">
                        <div className="brief-browser-bar">
                          <span className="brief-browser-dots" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                          </span>
                          <span className="home-label brief-browser-address">{section.browser.address}</span>
                          {section.link && (
                            <a
                              href={section.link.href}
                              target="_blank"
                              rel="noreferrer"
                              className="home-label brief-browser-visit"
                            >
                              Visit ↗
                            </a>
                          )}
                        </div>
                        {section.browser.live && section.link ? (
                          <div className="brief-browser-live">
                            <iframe
                              src={section.link.href}
                              title={`${section.images[0].alt} (live site)`}
                              loading="lazy"
                            />
                          </div>
                        ) : (
                          thumb(
                            { ...section.images[0], href: section.images[0].href || section.link?.href },
                            at[0],
                            "brief-thumb--browser"
                          )
                        )}
                      </div>
                    ) : (
                      thumb(
                        { ...section.images[0], aspect: section.aspect },
                        at[0],
                        section.aspect ? "brief-thumb--shaped" : "brief-thumb--natural"
                      )
                    )}
                    {section.images[0].caption && (
                      <figcaption className="home-label brief-caption">{section.images[0].caption}</figcaption>
                    )}
                  </figure>

                  <div className="brief-feature-text brief-prose">
                    {section.title && <h3 className="brief-point-title">{section.title}</h3>}
                    {section.text && <p>{section.text}</p>}
                    {section.link && (
                      <div>
                        <a
                          href={section.link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="home-button home-button--primary"
                        >
                          {section.link.label} ↗
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  className={`brief-grid${section.layout === "grid" ? " brief-grid--natural" : ""}${
                    section.layout === "row" ? " brief-grid--row" : ""
                  }${
                    section.columns === 1
                      ? " brief-grid--one"
                      : section.columns === 2
                        ? " brief-grid--two"
                        : section.columns === 3
                          ? " brief-grid--three"
                          : ""
                  }${section.fit === "contain" ? " brief-grid--contain" : ""}`}
                >
                  {section.images.map((image, i) => (
                    <figure
                      className="brief-figure"
                      key={image.src || image.embed}
                      style={section.layout === "row" ? { flex: `${image.ratio || 1} 1 0` } : undefined}
                    >
                      {section.layout === "row"
                        ? thumb({ ...image, aspect: String(image.ratio || 1) }, at[i], "brief-thumb--shaped")
                        : section.aspect
                        ? thumb({ ...image, aspect: section.aspect }, at[i], "brief-thumb--shaped")
                        : thumb(
                            image,
                            at[i],
                            section.layout === "grid" ? "brief-thumb--natural" : "brief-thumb--square"
                          )}
                      {image.caption && (
                        <figcaption className="home-label brief-caption">
                          {image.caption}
                          {image.href && <span aria-hidden="true"> ↗</span>}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </main>

      <SiteFooter />

      {/* ── Full-size viewer ── */}
      {current && (
        <div
          className="brief-lightbox"
          {...swipeHandlers}
          role="dialog"
          aria-modal="true"
          aria-label={`${brief.title} images`}
          onClick={close}
        >
          <button type="button" className="brief-lightbox-close lightbox-button" onClick={close} aria-label="Close">
            <CloseIcon />
          </button>
          {total > 1 && (
            <>
              <button
                type="button"
                className="brief-lightbox-arrow brief-lightbox-arrow--prev lightbox-button"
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
                className="brief-lightbox-arrow brief-lightbox-arrow--next lightbox-button"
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
          <img
            src={current.src}
            alt={current.alt}
            className="brief-lightbox-image"
            style={swipeStyle}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}