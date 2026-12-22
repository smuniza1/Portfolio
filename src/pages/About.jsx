import SiteHeader, { EMAIL } from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import "./Home.css";
import "./About.css";

/* Numbered list beside the photo (.01, .02 …). These are the kinds of work
   from your bio; swap in anything you like, e.g. words that describe you. */
const highlights = [
  "Social media",
  "Posters",
  "Cover art",
  "Web dev/design",
  "Logo design",
  "Package design",
  "Video production",
  "Animation",
];

/* Small "[ LABEL ]  value" lines under the list. Edit or add a line to change them. */
const facts = [
  { label: "Based in", value: "Washington, D.C. area" },
  { label: "From", value: "Richmond, VA" },
  { label: "Education", value: "BFA Graphic Design, minor in Computer Science · VCUarts" },
  { label: "Experience", value: "Multimedia Specialist · Carahsoft Technology Corp" },
];

/* Skills, as plain lists (no pills) */
const skillGroups = [
  { title: "Design", skills: ["Canva", "Photoshop", "Illustrator", "InDesign"] },
  {
    title: "Front-End",
    skills: ["Figma", "Framer", "UI/UX", "React.js", "HTML", "CSS", "JavaScript", "Responsive Design"],
  },
  { title: "Multimedia", skills: ["After Effects", "Lightroom", "Audition", "Premiere Pro", "Unity"] },
];

const twoDigits = (n) => String(n).padStart(2, "0");

export default function About({ openNav }) {
  return (
    <div className="home-page about-page">
      <SiteHeader openNav={openNav} />

      <main id="top" className="home-container home-main about-main">
        {/* ── Intro: big "About Me" at the bottom left, numbered list + photo on the right ── */}
        <section className="about-row about-intro" aria-labelledby="about-title">
          <div className="about-intro-body">
            <h1 id="about-title" className="about-title">About Me</h1>

            <ol className="about-highlights">
              {highlights.map((item, i) => (
                <li key={item}>
                  <span className="about-highlight-number">{twoDigits(i + 1)}</span>
                  <span className="about-highlight-text">{item}</span>
                </li>
              ))}
            </ol>

            <div className="about-photo">
              <img src="/images/portrait.jpeg" alt="Muniza Siddiqui portrait" />
            </div>

            <dl className="about-facts">
              {facts.map((fact) => (
                <div className="about-fact" key={fact.label}>
                  <dt>[ {fact.label} ]</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

          </div>
        </section>

        {/* ── Bio ── */}
        <section className="about-row" aria-labelledby="about-bio-label">
          <h2 id="about-bio-label" className="home-label about-row-label">About</h2>

          <div className="about-bio">
            <p>Welcome! I'm so glad you are here. I’m Muniza, a designer based in the D.C. area. I have a BFA in graphic design and a minor in computer science from VCUarts.</p>
            <p>
              I love to build unique ways to enhance a brand by mixing tech and design. At my core, I am an ambitious artist who loves to create across multiple mediums.
            </p>
            <p>
              I currently work as a multimedia specialist, and I am{" "}
              <strong>open to all kinds of opportunities across the United States</strong>. My dream is to work with a team of creatives for an agency or studio, where I can continue to grow as a designer.
            </p>
            <p>
              <a href={`mailto:${EMAIL}`} className="home-text-link">
                Get in touch <span aria-hidden="true">→</span>
              </a>
            </p>
          </div>
        </section>

        {/* ── Skills ── */}
        <section className="about-row" aria-labelledby="about-skills-label">
          <h2 id="about-skills-label" className="home-label about-row-label">Skills</h2>

          <div className="about-skills">
            {skillGroups.map((group) => (
              <div className="about-skill-group" key={group.title}>
                <h3 className="about-skill-title">{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}