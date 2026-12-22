import { EMAIL } from "./SiteHeader";
import "./SiteShell.css";

/* Your social profiles, shown in the footer's "Socials" column. Add a line to add one. */
const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/muniza.rt/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muniza-siddiqui/" },
];

/** Footer shared by every page, homepage included. Edit it here only. */
export default function SiteFooter() {
  return (
    <footer id="contact" className="footer-band">
      <div className="portfolio-container footer-band-inner">
        <div className="footer-band-message">
          <h2 className="footer-band-heading">Work with me.</h2>
        </div>

        {/* two columns: a small heading over each value */}
        <div className="footer-band-contact">
          <div className="footer-band-column">
            <span className="portfolio-label footer-band-column-label">Contact</span>
            <a href={`mailto:${EMAIL}`} className="footer-band-email">
              {EMAIL}
            </a>
            <a href="tel:+18046473632" className="footer-band-email footer-band-phone">
              804-647-3632
            </a>
          </div>
          <div className="footer-band-column">
            <span className="portfolio-label footer-band-column-label">Location</span>
            <span className="footer-band-location">Washington, D.C. area</span>
          </div>
          <div className="footer-band-column">
            <span className="portfolio-label footer-band-column-label">Socials</span>
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="footer-band-email footer-band-social"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}