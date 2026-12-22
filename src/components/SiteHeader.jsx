import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./SiteShell.css";

export const EMAIL = "sidmuniza@gmail.com";

// A link with `children` is a hover menu: its label isn't clickable, it just opens the menu
const headerLinks = [
  {
    label: "Design",
    children: [
      { to: "/graphics", label: "Graphic Design" },
      { to: "/webdesign", label: "Web Design" },
    ],
  },
  {
    label: "Photo/Video",
    children: [
      { to: "/photography", label: "Photo" },
      { to: "/video", label: "Video" },
    ],
  },
  { to: "/about", label: "About" },
];

/**
 * Top bar shared by every page.
 * Wide screens: the links sit in the bar, with hover menus for Design and Photo/Video.
 * Narrow screens (under 900px): a "Menu" button opens the same links in a dropdown panel.
 * The link for the page you're on is highlighted automatically.
 */
export default function SiteHeader() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  // while the small-screen menu is open: Escape or a click outside the header closes it
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointer = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [menuOpen]);

  return (
    <header className="home-header" ref={headerRef}>
      <div className="home-container home-header-inner">
        <div className="home-header-brand-group">
          <Link to="/" className="home-brand-icon" aria-label="Muniza Siddiqui — home" onClick={closeMenu}>
            <img src="/images/Home_icon.png" alt="" width="40" height="40" />
          </Link>
        </div>

        {/* ── Wide screens ── */}
        <nav className="home-nav" aria-label="Portfolio sections">
          <ul>
            {headerLinks.map(({ to, label, children }) =>
              children ? (
                <li key={label} className="home-nav-dropdown">
                  {/* not a link: hovering (or tabbing to) it opens the menu below */}
                  <span
                    className={`home-nav-link home-nav-dropdown-label${
                      children.some((c) => pathname.startsWith(c.to)) ? " is-current" : ""
                    }`}
                    tabIndex={0}
                    aria-haspopup="true"
                  >
                    {label}
                  </span>
                  <ul className="home-nav-menu">
                    {children.map((child) => (
                      <li key={child.to}>
                        <NavLink to={child.to} className="home-nav-menu-link">
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={to}>
                  {/* NavLink marks the page you're on with aria-current="page" */}
                  <NavLink to={to} className="home-nav-link">
                    {label}
                  </NavLink>
                </li>
              )
            )}
          </ul>
          <a href={`mailto:${EMAIL}`} className="home-button home-button--primary home-nav-cta">
            Get in touch
          </a>
        </nav>

        {/* ── Narrow screens: Menu button + dropdown panel ── */}
        <button
          type="button"
          className="home-nav-link home-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="site-mobile-menu"
        className={`home-mobile-menu${menuOpen ? " is-open" : ""}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Portfolio sections">
          {headerLinks.map(({ to, label, children }) =>
            children ? (
              <div key={label} className="home-mobile-group">
                <span className="home-label home-mobile-group-label">{label}</span>
                <ul>
                  {children.map((child) => (
                    <li key={child.to}>
                      <NavLink to={child.to} className="home-nav-menu-link" onClick={closeMenu}>
                        {child.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div key={to} className="home-mobile-group">
                <NavLink to={to} className="home-nav-menu-link" onClick={closeMenu}>
                  {label}
                </NavLink>
              </div>
            )
          )}
        </nav>
        <a
          href={`mailto:${EMAIL}`}
          className="home-button home-button--primary home-nav-cta home-mobile-cta"
          onClick={closeMenu}
        >
          Get in touch
        </a>
      </div>
    </header>
  );
}
