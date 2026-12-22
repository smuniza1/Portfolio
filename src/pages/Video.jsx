import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import "./Home.css";
import "./WebDesign.css";
import "./Video.css";

/**
 * Your videos. Add an object to add a tab.
 *   platform     shown on the tab, in the player bar and on the button
 *   description  one line under the player (edit these to your own words)
 *   skills       what you used, listed under the description (like Web Design)
 */
const videos = [
  {
    id: "summer",
    title: "Summer",
    platform: "Vimeo",
    href: "https://vimeo.com/318452688?fl=ip&fe=ec",
    image: "/images/summer thumbnail.png",
    imageAlt: "Summer video thumbnail",
    skills: ["Adobe Premiere", "Video Editing", "Color Grading"], // TO ADD: e.g. ["Premiere Pro", "After Effects"]. Nothing shows until you add some
  },
  {
    id: "soar365",
    title: "SOAR365 Volunteer Impact Video",
    platform: "YouTube",
    href: "https://youtu.be/sRkQY4YMkjA?si=s8WNVrFGs_5fitEH",
    image: "/images/soar365 thumbnail.png",
    imageAlt: "SOAR365 Volunteer Impact Video thumbnail",
    skills: ["Adobe Premiere", "B-Roll", "Video Editing"], // TO ADD: e.g. ["Premiere Pro", "After Effects"]. Nothing shows until you add some
  },
];

export default function Video({ openNav }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const video = videos[selectedIndex];

  return (
    <div className="home-page webdesign-showcase video-page">
      <SiteHeader openNav={openNav} />

      <main id="top" className="webdesign-main-content">
        <section className="portfolio-container webdesign-intro">
          {/* ── Title ── */}
          <div className="webdesign-masthead">
            <div className="webdesign-masthead-title-group">
              <h1 className="webdesign-title">Video</h1>
            </div>
          </div>

          <div className="webdesign-stage-area">
            {/* ── Player showing the selected video ── */}
            <div className="video-player">
              <a
                href={video.href}
                target="_blank"
                rel="noreferrer"
                className="video-player-screen"
                aria-label={`Watch ${video.title} on ${video.platform}`}
              >
                <img
                  key={video.id}
                  src={video.image}
                  alt={video.imageAlt}
                  className="video-player-image"
                />
                <span className="video-play-button" aria-hidden="true" />
              </a>

              <div className="video-player-bar" aria-hidden="true">
                <span className="video-player-bar-play" />
                <span className="video-player-track">
                  <span className="video-player-track-fill" />
                </span>
                <span className="portfolio-label video-player-platform">{video.platform}</span>
              </div>
            </div>

            {/* ── Video switcher (same tabs as the Web Design page) ── */}
            <div className="project-tab-list" role="tablist" aria-label="Videos">
              {videos.map((v, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`project-tab${isSelected ? " is-selected" : ""}`}
                    onClick={() => setSelectedIndex(index)}
                  >
                    <span className="portfolio-label project-tab-label">{v.platform}</span>
                    <span className="project-tab-title">{v.title}</span>
                  </button>
                );
              })}
            </div>

            {/* ── Details for the selected video ── */}
            <div className="project-detail" role="tabpanel">
              <div className="project-detail-text">
                <h2 className="project-detail-title">{video.title}</h2>
                <p className="project-detail-description">{video.description}</p>
                {video.skills?.length > 0 && (
                  <div className="project-skills">
                    <span className="portfolio-label project-skills-label">Skills</span>
                    <ul className="project-skills-list">
                      {video.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <a
                href={video.href}
                target="_blank"
                rel="noreferrer"
                className="home-text-link project-detail-link"
              >
                Watch on {video.platform} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
