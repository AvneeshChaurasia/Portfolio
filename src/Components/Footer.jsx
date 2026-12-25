import React from "react";

import {
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  BrainCircuit,
  Heart,
} from "lucide-react";

// Replace with your actual links.
const EMAIL = "your-email@example.com";
const LINKEDIN = "https://www.linkedin.com/in/your-profile";
const GITHUB = "https://github.com/your-username";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "instant" : "smooth",
    });
  };

  return (
    <footer className="portfolio-footer">
      <div className="footer-container">

        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-icon">
                <BrainCircuit size={25} />
              </span>

              <span>
                Avneesh<span className="footer-accent">.</span>
              </span>
            </a>

            <p>
              AI & Machine Learning Engineer in the making,
              building intelligent applications and exploring
              real-world solutions.
            </p>

            <div className="footer-socials">
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={19} />
              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={19} />
              </a>

              <a href={`mailto:${EMAIL}`} aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </div>

          <div className="footer-navigation">
            <h3>Quick Links</h3>

            <div className="footer-nav-links">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-connect">
            <h3>Let's Connect</h3>

            <p>
              Interested in working together on an AI or
              machine learning project?
            </p>

            <a href="#contact" className="footer-contact-btn">
              Contact Me
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Avneesh Chaurasia.
            All rights reserved.
          </p>

          <button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp size={16} />
          </button>
        </div>
      </div>

      <style>{`
        .portfolio-footer {
          position: relative;
          padding: 55px 24px 22px;
          background:
            radial-gradient(circle at 90% 0%,
              rgba(37,99,235,.25), transparent 35%),
            linear-gradient(135deg, #0b1832, #102a56);
          color: #fff;
        }

        .footer-container {
          max-width: 1150px;
          margin: 0 auto;
        }

        .footer-main {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 45px;
          padding-bottom: 36px;
        }

        .footer-logo {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-size: 28px;
          font-weight: 800;
          color: white;
          text-decoration: none;
          letter-spacing: -1px;
        }

        .footer-logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          border-radius: 14px;
          background: #2563eb;
          color: white;
        }

        .footer-accent {
          color: #60a5fa;
        }

        .footer-brand p,
        .footer-connect p {
          color: #bfcee6;
          font-size: 14px;
          line-height: 1.8;
          margin: 16px 0;
        }

        .footer-socials {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .footer-socials a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border: 1px solid rgba(191,219,254,.22);
          border-radius: 12px;
          background: rgba(255,255,255,.06);
          color: #dbeafe;
          transition: transform .25s, background .25s;
        }

        .footer-socials a:hover {
          transform: translateY(-4px);
          background: #2563eb;
          color: white;
        }

        .footer-main h3 {
          font-size: 18px;
          font-weight: 700;
          margin: 8px 0 18px;
          color: #fff;
        }

        .footer-nav-links {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .footer-nav-links a {
          color: #bfcee6;
          font-size: 14px;
          text-decoration: none;
          transition: color .2s;
        }

        .footer-nav-links a:hover {
          color: #93c5fd;
        }

        .footer-contact-btn {
          display: inline-flex;
          align-items: center;
          padding: 11px 19px;
          border-radius: 10px;
          background: #2563eb;
          color: white;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: background .2s;
        }

        .footer-contact-btn:hover {
          background: #3b82f6;
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          border-top: 1px solid rgba(191,219,254,.18);
          padding-top: 20px;
        }

        .footer-bottom p {
          color: #bfcee6;
          font-size: 13px;
          margin: 0;
        }

        .footer-top-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          border: 1px solid rgba(191,219,254,.25);
          border-radius: 10px;
          background: rgba(255,255,255,.07);
          color: #dbeafe;
          font: inherit;
          font-size: 13px;
          cursor: pointer;
        }

        .footer-top-btn:hover {
          background: #2563eb;
          color: white;
        }

        @media (max-width: 850px) {
          .footer-main {
            grid-template-columns: 1.4fr 1fr;
            gap: 28px;
          }

          .footer-brand {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 550px) {
          .portfolio-footer {
            padding: 40px 18px 20px;
          }

          .footer-main {
            grid-template-columns: 1fr;
          }

          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-socials a {
            transition: none;
          }

          .footer-socials a:hover {
            transform: none;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;