import { useEffect, useRef, useState } from "react";

import {
  House,
  UserRound,
  FolderOpen,
  Code2,
  GraduationCap,
  Mail,
} from "lucide-react";

const links = [
  { name: "Home", id: "home", icon: House },
  { name: "About", id: "about", icon: UserRound },
  { name: "Projects", id: "projects", icon: FolderOpen },
  { name: "Skills", id: "skills", icon: Code2 },
  { name: "Education", id: "education", icon: GraduationCap },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [activeSection, setActiveSection] = useState(
    window.location.hash.slice(1) || "home"
  );

  const navRef = useRef(null);
  const toggleRef = useRef(null);

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Track the section currently visible on the page
  useEffect(() => {
    const sections = [
      ...links.map((link) => link.id),
      "contact",
    ]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 120;

      let current = "home";

      sections.forEach((section) => {
        if (
          section.getBoundingClientRect().top + window.scrollY
          <= scrollPosition
        ) {
          current = section.id;
        }
      });

      if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 5
      ) {
        current = sections[sections.length - 1]?.id || current;
      }

      setActiveSection(current);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const handleNavigation = (id) => {
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="floating-navbar" ref={navRef}>
        <nav className="floating-nav-inner" aria-label="Main navigation">

          {/* Logo */}
          <a
            href="#home"
            className="floating-nav-logo"
            onClick={() => handleNavigation("home")}
            aria-label="Go to home"
          >
            AC<span>.</span>
          </a>

          {/* Hamburger and dropdown */}
          <div className="floating-nav-menu">
            <button
              ref={toggleRef}
              type="button"
              className={`floating-nav-toggle ${
                menuOpen ? "is-open" : ""
              }`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="portfolio-dropdown"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            {menuOpen && (
              <div
                id="portfolio-dropdown"
                className="floating-nav-dropdown"
              >
                <div className="floating-nav-label">
                  Navigation
                </div>

                {links.map(({ name, id, icon: Icon }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={`floating-nav-link ${
                      activeSection === id ? "selected" : ""
                    }`}
                    onClick={() => handleNavigation(id)}
                    aria-current={
                      activeSection === id ? "location" : undefined
                    }
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    <span>{name}</span>
                  </a>
                ))}

                <a
                  href="#contact"
                  className="floating-nav-contact"
                  onClick={() => handleNavigation("contact")}
                >
                  <Mail size={18} />
                  Contact
                </a>
              </div>
            )}
          </div>
        </nav>
      </header>

      <style>{`
        .floating-navbar {
          position: fixed;
          top: 22px;
          left: 0;
          right: 0;
          z-index: 9999;
          padding: 0 24px;
          box-sizing: border-box;
          background: transparent;
          pointer-events: none;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .floating-nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .floating-nav-logo {
          pointer-events: auto;
          display: inline-flex;
          align-items: center;
          font-size: 36px;
          font-weight: 800;
          line-height: 1;
          letter-spacing: -2px;
          color: #102a56;
          text-decoration: none;
        }

        .floating-nav-logo span {
          color: #2563eb;
        }

        .floating-nav-menu {
          position: relative;
          pointer-events: auto;
        }

        .floating-nav-toggle {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          width: 48px;
          height: 48px;
          padding: 0;
          border: none;
          border-radius: 15px;
          background: #2563eb;
          cursor: pointer;
          box-shadow: 0 5px 16px rgba(37, 99, 235, 0.25);
          transition: background 0.2s ease;
        }

        .floating-nav-toggle span {
          display: block;
          width: 21px;
          height: 2px;
          border-radius: 5px;
          background: white;
          transition: transform 0.25s ease, opacity 0.25s ease;
        }

        .floating-nav-toggle:hover,
        .floating-nav-toggle.is-open {
          background: #102a56;
        }

        .floating-nav-toggle.is-open span:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }

        .floating-nav-toggle.is-open span:nth-child(2) {
          opacity: 0;
        }

        .floating-nav-toggle.is-open span:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        .floating-nav-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          width: 225px;
          padding: 14px;
          box-sizing: border-box;
          border-radius: 20px;
          background: #ffffff;
          border: 1px solid #dbeafe;
          box-shadow: 0 12px 35px rgba(16, 42, 86, 0.15);
          display: flex;
          flex-direction: column;
          gap: 4px;
          animation: floatingMenuOpen 0.2s ease both;
        }

        .floating-nav-label {
          padding: 8px 12px 10px;
          color: #64748b;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.6px;
          text-transform: uppercase;
        }

        .floating-nav-link,
        .floating-nav-contact {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: 11px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .floating-nav-link {
          color: #33496c;
        }

        .floating-nav-link:hover,
        .floating-nav-link.selected {
          background: #e5edff;
          color: #1d4ed8;
        }

        .floating-nav-contact {
          margin-top: 8px;
          background: #2563eb;
          color: #ffffff;
        }

        .floating-nav-contact:hover {
          background: #1d4ed8;
        }

        .floating-nav-toggle:focus-visible,
        .floating-nav-inner a:focus-visible {
          outline: 3px solid #60a5fa;
          outline-offset: 3px;
        }

        @keyframes floatingMenuOpen {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 850px) {
          .floating-navbar {
            top: 16px;
            padding: 0 20px;
          }

          .floating-nav-logo {
            font-size: 30px;
          }

          .floating-nav-toggle {
            width: 44px;
            height: 44px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .floating-nav-dropdown {
            animation: none;
          }

          .floating-nav-toggle span {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}