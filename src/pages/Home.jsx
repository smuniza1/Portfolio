import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import "./Home.css";



/**
 * Project directory. Each row either links to a page on your site (`to`)
 * or opens an outside link in a new tab (`href`).
 * `action` is the small mono label on the right of the row.
 */
const projectDirectory = [
  {
    key: "graphic",
    label: "Graphic Design",
    items: [
      { title: "Lost in Frenchlation", to: "/graphics/lost-in-frenchlation", action: "Explore" },
      { title: "Mama's NY Style Pizza", to: "/graphics/mamas-ny-style-pizza", action: "Explore" },
      { title: "Music Pops", to: "/graphics/music-pops", action: "Explore" },
      { title: "Saiyr Paper Co.", to: "/graphics/saiyr", action: "Explore" },
    ],
  },
  {
    key: "web",
    label: "Web Design",
    items: [
      {
        title: "Hand Embroidery 101",
        sub: "Responsive web design",
        href: "https://smuniza1.github.io/Hand-Embroidery-101/",
        action: "Live site",
      },
      {
        title: "Saiyr Paper Co.",
        sub: "Product landing page",
        href: "https://smuniza1.github.io/Saiyr-Product-Landing-Page/",
        action: "Live site",
      },
    ],
  },
  {
    key: "photo",
    label: "Photography",
    items: [
      { title: "Global Cyber Innovation Summit", sub: "Event photography · 2025", to: "/photography", action: "Gallery" },
      { title: "OODAcon", sub: "Event photography · 2024", to: "/photography", action: "Gallery" },
      { title: "ICVF", sub: "Event photography · 2024", to: "/photography", action: "Gallery" },
    ],
  },
  {
    key: "video",
    label: "Video",
    items: [
      { title: "Summer", sub: "Video on Vimeo", href: "https://vimeo.com/318452688?fl=ip&fe=ec", action: "Watch" },
      {
        title: "SOAR365 Volunteer Impact Video",
        sub: "Video on YouTube",
        href: "https://youtu.be/sRkQY4YMkjA?si=s8WNVrFGs_5fitEH",
        action: "Watch",
      },
    ],
  },
];

/* Selected work cards */
const selectedWork = [
  {
    to: "/graphics",
    img: "/images/lif-social-1.jpeg",
    alt: "Lost in Frenchlation social media post",
    title: "Lost in Frenchlation",
    tag: "Graphic",
    text: "Social media posts and story graphics.",
  },
  {
    to: "/graphics",
    img: "/images/mural-full.jpg",
    alt: "Mama's NY Style Pizza mural",
    title: "Mama's NY Style Pizza",
    tag: "Graphic",
    text: "Logo and mural artwork, including onion, bell pepper, tomato and mushroom panels.",
  },
  {
    to: "/graphics",
    img: "/images/music-pops-box-design.png",
    alt: "Music Pops box design",
    title: "Music Pops",
    tag: "Packaging",
    text: "Box design and four flavor wrappers: Bomb Pop, Orange, Tutti Fruity and Blue Raspberry.",
  },
  {
    href: "https://smuniza1.github.io/Saiyr-Product-Landing-Page/",
    img: "/images/saiyr thumbnail.png",
    alt: "Saiyr Paper Co. landing page",
    title: "Saiyr Paper Co.",
    tag: "Web",
    text: "Product landing page.",
  },
  {
    href: "https://youtu.be/sRkQY4YMkjA?si=s8WNVrFGs_5fitEH",
    img: "/images/soar365 thumbnail.png",
    alt: "SOAR365 Volunteer Impact Video thumbnail",
    title: "SOAR365 Volunteer Impact Video",
    tag: "Video",
    text: "A video showing the impact of SOAR365 volunteers.",
  },
  {
    to: "/photography",
    img: "/images/Photography/global-cyber-may-25.jpeg",
    alt: "Global Cyber Innovation Summit 2025",
    title: "Global Cyber Innovation Summit",
    tag: "2025",
    text: "Event photography from the 2025 summit.",
  },
];

const experienceAndEducation = [
  {
    title: "Multimedia Specialist · Carahsoft Technology Corp",
    sub: "Video, photography and design",
    when: "Current",
  },
  {
    title: "BFA Graphic Design, minor in Computer Science · VCUarts",
    sub: "Richmond, VA",
    when: "Degree",
  },
];

const toolkitSkills = [
  "Canva",
  "Photoshop",
  "Illustrator",
  "InDesign",
  "Figma",
  "Framer",
  "UI/UX",
  "React.js",
  "HTML",
  "CSS",
  "JavaScript",
  "Responsive Design",
  "After Effects",
  "Lightroom",
  "Audition",
  "Premiere Pro",
  "Unity",
];

/* Link that works for both internal routes and outside URLs */
function ProjectLink({ to, href, className, children, ...rest }) {
  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} {...rest}>
      {children}
    </a>
  );
}



/* Kept from your original file in case another file imports it. Not used on this page. */
export function EchoName() {
  const copies = 15;

  return (
    <div className="echo-wrap">
      {Array.from({ length: copies }).map((_, i) => {
        const offset = copies - 1 - i;
        const x = offset * 10;
        const y = offset * offset * 0.45;

        return (
          <span
            key={i}
            className={`echo-layer ${i === copies - 1 ? "front" : "back"}`}
            style={{
              transform: `translate(-50%, 0) translate(${x}px, ${y}px)`,
              animationDelay: `${(copies - 1 - i) * 40}ms`,
            }}
          >
            Muniza Siddiqui
          </span>
        );
      })}
    </div>
  );
}

export default function Home({ openNav }) {
  return (
    <div className="home-page" id="top">
      {/* ── Header (shared with the other pages) ── */}
      <SiteHeader openNav={openNav} />

      <main className="home-main">
        {/* ── Hero ── */}
        <section className="home-container home-hero">
          <div className="home-hero-title-block">
            <h1 className="home-hero-title">Muniza Siddiqui</h1>

            <div className="home-hero-meta-row">
              <span className="home-pill home-pill--static">Designer & Artist</span>
            </div>
          </div>

          <div className="home-hero-body">
            <div className="home-hero-copy">
              <h2 className="home-heading">
                Multidisciplinary creative building community through brand identity.
              </h2>
              <p className="home-hero-lead">
                My work spans across brand design, web design, motion design, illustration, photo, and video.
                My goal is to not only create, but also build brands that resonate with people.
              </p>
              <div className="home-hero-actions">
                <a href="#directory" className="home-text-link">
                  Explore work directory <span aria-hidden="true">↓</span>
                </a>
                <Link to="/about" className="home-text-link">
                  About me <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* thin line between the hero and the project directory */}
        <div className="home-container">
          <hr className="home-divider" />
        </div>

        {/* ── Project directory ── */}
        <section id="directory" className="home-directory">
          <div className="home-container home-directory-inner">
            <div className="home-section-header">
              <div>
                <h2 className="home-heading-xl home-directory-title">Project Directory</h2>
              </div>
            </div>

            <div className="home-directory-grid">
              {projectDirectory
                .map((group) => (
                  <div className="home-directory-card" key={group.key}>
                    <div className="home-directory-card-header">
                      <span className="home-pill directory-card-header">{group.label}</span>
                    </div>

                    <ul className="home-row-list">
                      {group.items.map((item) => (
                        <li key={item.title}>
                          <ProjectLink to={item.to} href={item.href} className="home-row-link">
                            <span className="home-row-text">
                              <span className="home-row-title">{item.title}</span>
                            </span>
                            <span className="home-label home-row-action">
                              {item.action} {item.to ? "→" : "↗"}
                            </span>
                          </ProjectLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* //── Experience & toolkit ── 
        <section id="experience" className="home-container home-experience">
          <div className="home-experience-panel">
            <div className="home-experience-column">
              <span className="home-label home-eyebrow">Background</span>
              <h2 className="home-heading-md">Experience &amp; Education</h2>
              <ul className="home-row-list">
                {experienceAndEducation.map((item) => (
                  <li key={item.title} className="home-experience-row">
                    <span className="home-row-text">
                      <span className="home-row-title">{item.title}</span>
                      <span className="home-row-subtitle">{item.sub}</span>
                    </span>
                    <span className="home-label home-row-action">{item.when}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="home-experience-column">
              <span className="home-label home-eyebrow">Capabilities</span>
              <h2 className="home-heading-md">Core Toolkit</h2>
              <ul className="home-toolkit-tags">
                {toolkitSkills.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>*/}
      </main>

      {/* ── Footer (shared with every page: components/SiteFooter.jsx) ── */}
      <SiteFooter />
    </div>
  );
}