import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import "./Home.css";
import "./WebDesign.css";

/**
 * Your web design projects. Add a new object to show another tab.
 *   tabLabel  small mono label on the tab
 *   address   what shows in the browser window's address bar
 *   skills    what you used on the project, listed under its description
 */
const webProjects = [
  {
    id: "saiyr-paper-co",
    tabLabel: "Online Catalog",
    title: "Gems of Gemroad",
    address: "gemsofgemroad.wordpress.com",
    href: "https://gemsofgemroad.wordpress.com/",
    image: "/images/gems-of-gemroad thumbnail.jpg",
    imageAlt: "Gems of Gemroad online catalog",
    description: "An online catalog where customers can browse stones.",
    skills: ["Wordpress", "HTML", "CSS", "Figma", "Procreate"], // TO ADD: the skills you used, e.g. ["HTML", "CSS"]. Nothing shows until you add some
  },
  {
    id: "hand-embroidery-101",
    tabLabel: "Animations & Website",
    title: "Hand Embroidery 101",
    address: "smuniza1.github.io / Hand-Embroidery-101",
    href: "https://smuniza1.github.io/Hand-Embroidery-101/",
    image: "/images/hand embroidery 101 thumbnail.png",
    imageAlt: "Hand Embroidery 101 website",
    description: "A responsive website showing the basics of hand embroidery through animations.",
    skills: ["After Effects", "HTML", "CSS"],
  },
  
];


// Small screens (under 768px wide) show the thumbnail instead of the live site
const SMALL_SCREEN = "(max-width: 767px)";

function useIsSmallScreen() {
  const [isSmall, setIsSmall] = useState(() => window.matchMedia(SMALL_SCREEN).matches);
  useEffect(() => {
    const query = window.matchMedia(SMALL_SCREEN);
    const update = () => setIsSmall(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return isSmall;
}

export default function WebDesign({ openNav }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const isSmallScreen = useIsSmallScreen();
  const selectedProject = webProjects[selectedIndex];

  return (
    <div className="home-page webdesign-showcase">
      <SiteHeader openNav={openNav} />

      <main id="top" className="webdesign-main-content">
        {/* ── Title + counts ── */}
        <section className="portfolio-container webdesign-intro">
          <div className="webdesign-masthead">
            <div className="webdesign-masthead-title-group">
              <h1 className="webdesign-title">Web Design</h1>
            </div>
          </div>

          {/* ── Browser window showing the selected project ── */}
          <div className="webdesign-stage-area">
            <div className="browser-stage">
              <div className="browser-stage-bar">
                <span className="browser-stage-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="portfolio-label browser-stage-address">
                  {selectedProject.address}
                </span>
                <a
                  href={selectedProject.href}
                  target="_blank"
                  rel="noreferrer"
                  className="portfolio-label browser-stage-visit"
                >
                  Visit ↗
                </a>
              </div>

              {isSmallScreen ? (
                /* small screens: the thumbnail, linking to the live site */
                <a href={selectedProject.href} target="_blank" rel="noreferrer">
                  <img
                    key={selectedProject.id}
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    className="browser-stage-image"
                  />
                </a>
              ) : (
                /* larger screens: the live site, scrollable right in the window */
                <iframe
                  key={selectedProject.id}
                  src={selectedProject.href}
                  title={selectedProject.imageAlt}
                  className="browser-stage-frame"
                  loading="lazy"
                />
              )}
            </div>

            {/* ── Project switcher ── */}
            <div className="project-tab-list" role="tablist" aria-label="Web design projects">
              {webProjects.map((project, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`project-tab${isSelected ? " is-selected" : ""}`}
                    onClick={() => setSelectedIndex(index)}
                  >
                    <span className="portfolio-label project-tab-label">
                      {project.tabLabel}
                    </span>
                    <span className="project-tab-title">{project.title}</span>
                  </button>
                );
              })}
            </div>

            {/* ── Details for the selected project ── */}
            <div className="project-detail" role="tabpanel">
              <div className="project-detail-text">
                <h2 className="project-detail-title">{selectedProject.title}</h2>
                <p className="project-detail-description">{selectedProject.description}</p>
                {selectedProject.skills?.length > 0 && (
                  <div className="project-skills">
                    <span className="portfolio-label project-skills-label">Skills</span>
                    <ul className="project-skills-list">
                      {selectedProject.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <a
                href={selectedProject.href}
                target="_blank"
                rel="noreferrer"
                className="home-text-link project-detail-link"
              >
                Visit live site <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter />
    </div>
  );
}