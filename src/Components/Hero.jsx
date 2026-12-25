import { useEffect, useState } from "react";
import {
  ArrowRight,
  Download,
  Code2,
  Database,
  Sparkles,
} from "lucide-react";

const roles = [
  "AI/ML Engineer",
  "Data Scientist",
  "Python Developer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    let delay = deleting ? 45 : 85;

    if (!deleting && displayText === currentRole) {
      delay = 1800;
    }

    const timer = setTimeout(() => {
      if (!deleting && displayText === currentRole) {
        setDeleting(true);
      } else if (deleting && displayText === "") {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayText(
          currentRole.slice(
            0,
            displayText.length + (deleting ? -1 : 1)
          )
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, deleting, roleIndex]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">

        {/* LEFT SIDE */}
        <div className="hero-content">

          <div className="hero-badge">
            <span className="hero-status-dot"></span>
            Open to AI/ML Opportunities
          </div>

          <p className="hero-greeting">
            Hello, I'm
          </p>

          <h1 className="hero-name">
            Avneesh
            <span>Chaurasia</span>
          </h1>

          <div className="hero-role">
            <span className="hero-role-line"></span>

            <span>
              {displayText}
              <span className="hero-cursor">|</span>
            </span>
          </div>

          <p className="hero-description">
            An AI & Machine Learning engineering student
            passionate about building intelligent systems,
            generative AI applications, and real-world
            solutions using AI and ML.
          </p>

          <div className="hero-actions">

            <a href="#projects" className="hero-primary-btn">
              Explore Projects
              <ArrowRight size={19} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="hero-secondary-btn"
            >
              <Download size={19} />
              Download CV
            </a>

          </div>

          <div className="hero-tech-stack">
            <span>Python</span>
            <i></i>
            <span>Machine Learning</span>
            <i></i>
            <span>Gen AI</span>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="hero-visual">

          <div className="hero-visual-glow"></div>

          <div className="hero-orbit hero-orbit-outer">
            <span className="hero-orbit-dot"></span>
          </div>

          <div className="hero-orbit hero-orbit-inner">
            <span className="hero-orbit-dot"></span>
          </div>

          <div className="hero-profile-frame">
            <img
              src="/images/profile.png"
              alt="Avneesh Chaurasia"
              className="hero-profile-image"
              decoding="async"
              fetchPriority="high"
            />
          </div>

          <div className="hero-float-card hero-card-ai">
            <div className="hero-card-icon">
              <Sparkles size={23} />
            </div>

            <div>
              <strong>Generative AI</strong>
              <small>Intelligent Systems</small>
            </div>
          </div>

          <div className="hero-float-card hero-card-code">
            <div className="hero-card-icon">
              <Code2 size={23} />
            </div>

            <div>
              <strong>Development</strong>
              <small>Python & React</small>
            </div>
          </div>

          <div className="hero-float-card hero-card-ml">
            <div className="hero-card-icon">
              <Database size={23} />
            </div>

            <div>
              <strong>Machine Learning</strong>
              <small>Data & Models</small>
            </div>
          </div>

        </div>

      </div>

      <style>{`

        /* =========================
           HERO SECTION
        ========================= */

        .hero-section {
          position: relative;
          width: 100%;
          min-height: 100vh;
          min-height: 100svh;

          display: flex;
          align-items: center;

          padding: 140px 6% 70px;
          box-sizing: border-box;
          overflow: hidden;

          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #102A56;
        }

        .hero-container {
          width: 100%;
          max-width: 1250px;
          margin: 0 auto;

          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 40px;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          animation: heroFadeUp 0.8s ease both;
        }

        /* AVAILABILITY BADGE */

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;

          padding: 10px 16px;
          border-radius: 50px;

          background: rgba(255, 255, 255, 0.65);
          border: 1px solid rgba(37, 99, 235, 0.18);

          color: #1D4ED8;
          font-size: 13px;
          font-weight: 700;

          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.06);
        }

        .hero-status-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;

          background: #16A34A;
          box-shadow: 0 0 0 4px rgba(22, 163, 74, 0.12);

          animation: heroPulse 2s infinite;
        }

        /* INTRODUCTION */

        .hero-greeting {
          margin: 30px 0 8px;

          font-size: clamp(22px, 2.5vw, 32px);
          font-weight: 500;
          color: #33496C;
        }

        .hero-name {
          margin: 0;

          font-size: clamp(58px, 6.4vw, 94px);
          font-weight: 800;
          line-height: 1.02;
          letter-spacing: -4px;

          color: #102A56;
        }

        .hero-name span {
          display: block;

          background: linear-gradient(
            120deg,
            #2563EB,
            #1D4ED8,
            #0891B2
          );

          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* ANIMATED ROLE */

        .hero-role {
          display: flex;
          align-items: center;
          gap: 12px;

          min-height: 42px;
          margin-top: 24px;

          font-size: clamp(20px, 2.1vw, 29px);
          font-weight: 700;
          color: #1D4ED8;
        }

        .hero-role-line {
          width: 30px;
          height: 3px;
          flex-shrink: 0;

          border-radius: 5px;
          background: #2563EB;
        }

        .hero-cursor {
          margin-left: 3px;
          animation: heroBlink 0.8s infinite;
        }

        .hero-description {
          max-width: 560px;
          margin: 18px 0 0;

          font-size: clamp(16px, 1.3vw, 19px);
          line-height: 1.8;
          font-weight: 400;
          color: #33496C;
        }

        /* ACTION BUTTONS */

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;

          margin-top: 30px;
        }

        .hero-primary-btn,
        .hero-secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;

          min-height: 54px;
          padding: 0 24px;
          border-radius: 14px;
          box-sizing: border-box;

          font-size: 15px;
          font-weight: 700;
          text-decoration: none;

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .hero-primary-btn {
          background: linear-gradient(
            135deg,
            #2563EB,
            #1D4ED8
          );

          color: #FFFFFF;

          box-shadow: 0 8px 22px rgba(37, 99, 235, 0.25);
        }

        .hero-secondary-btn {
          background: rgba(255, 255, 255, 0.7);
          border: 1px solid rgba(37, 99, 235, 0.25);
          color: #102A56;
        }

        .hero-primary-btn:hover,
        .hero-secondary-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 24px rgba(37, 99, 235, 0.18);
        }

        /* TECHNOLOGY LABELS */

        .hero-tech-stack {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;

          margin-top: 28px;

          color: #526987;
          font-size: 13px;
          font-weight: 600;
        }

        .hero-tech-stack i {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #2563EB;
        }

        /* =========================
           RIGHT SIDE AI VISUAL
        ========================= */
        .hero-visual {
          position: relative;
          width: 100%;
          max-width: 500px;
          aspect-ratio: 1;
          margin: 0 auto;

          display: flex;
          align-items: center;
          justify-content: center;

          isolation: isolate;
        }

        .hero-visual-glow {
          position: absolute;
          inset: 4%;
          border-radius: 50%;
          pointer-events: none;

          background: radial-gradient(
            circle,
            rgba(37, 99, 235, 0.18),
            rgba(96, 165, 250, 0.08) 48%,
            transparent 72%
          );
        }

        /* ORBITS */

        .hero-orbit {
          position: absolute;
          top: 50%;
          left: 50%;
          border-radius: 50%;
          box-sizing: border-box;
          pointer-events: none;
        }

        .hero-orbit-outer {
          width: 94%;
          aspect-ratio: 1;
          border: 1px dashed rgba(37, 99, 235, 0.35);
          animation: heroOrbitRotate 30s linear infinite;
        }

        .hero-orbit-inner {
          width: 82%;
          aspect-ratio: 1;
          border: 1px solid rgba(37, 99, 235, 0.22);
          animation: heroOrbitRotate 22s linear infinite reverse;
        }

        .hero-orbit-dot {
          position: absolute;
          top: 50%;
          left: -5px;

          width: 10px;
          height: 10px;
          border-radius: 50%;

          background: #2563eb;
          box-shadow: 0 0 10px rgba(37, 99, 235, 0.35);
        }

        .hero-orbit-inner .hero-orbit-dot {
          top: -5px;
          left: 50%;
          background: #06b6d4;
        }

        @keyframes heroOrbitRotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }

          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        /* PROFILE PHOTO */

        .hero-profile-frame {
          position: relative;
          z-index: 2;

          width: 76%;
          aspect-ratio: 1;
          padding: 5px;
          box-sizing: border-box;
          border-radius: 50%;

          background: linear-gradient(
            145deg,
            #ffffff 0%,
            #93c5fd 35%,
            #2563eb 75%,
            #06b6d4 100%
          );

          box-shadow:
            0 0 0 4px rgba(255, 255, 255, 0.55),
            0 16px 35px rgba(37, 99, 235, 0.20);
        }

        .hero-profile-image {
          display: block;
          width: 100%;
          height: 100%;
          box-sizing: border-box;

          border: 3px solid #ffffff;
          border-radius: 50%;

          object-fit: cover;
          object-position: center 35%;

          filter: none;
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
          image-rendering: auto;
        }

        /* FLOATING CARDS */

        .hero-float-card {
          position: absolute;
          z-index: 3;

          display: flex;
          align-items: center;
          gap: 10px;

          padding: 12px 15px;
          border-radius: 16px;

          background: #f8fbff;
          border: 1px solid #ffffff;

          box-shadow:
            0 6px 18px rgba(37, 99, 235, 0.12);

          backdrop-filter: none;
          -webkit-backdrop-filter: none;

          animation: heroCardFloat 4s ease-in-out infinite;
        }

        .hero-card-icon {
          width: 38px;
          height: 38px;
          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 11px;
          background: #e2edff;
          color: #2563eb;
        }

        .hero-float-card strong {
          display: block;
          font-size: 14px;
          font-weight: 700;
          color: #102a56;
        }

        .hero-float-card small {
          display: block;
          margin-top: 3px;
          font-size: 11px;
          color: #526987;
        }

        .hero-card-ai {
          top: 2%;
          right: 0;
        }

        .hero-card-code {
          left: -3%;
          top: 67%;
          animation-delay: -1.5s;
        }

        .hero-card-ml {
          right: 0;
          bottom: 1%;
          animation-delay: -2.5s;
        }

        @keyframes heroCardFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-6px);
          }
        }

        /* =========================
           ANIMATIONS
        ========================= */

        @keyframes heroFadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroRotate {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes heroCoreFloat {
          0%, 100% {
            transform: translateY(0) rotate(-5deg);
          }

          50% {
            transform: translateY(-12px) rotate(0deg);
          }
        }

        @keyframes heroCardFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-9px);
          }
        }

        @keyframes heroBlink {
          50% {
            opacity: 0;
          }
        }

        @keyframes heroPulse {
          50% {
            box-shadow: 0 0 0 7px rgba(22, 163, 74, 0.08);
          }
        }

        /* =========================
           RESPONSIVE DESIGN
        ========================= */

        @media (max-width: 1000px) {
          .hero-container {
            gap: 20px;
          }

          .hero-float-card {
            padding: 10px 12px;
          }
        }

        @media (max-width: 850px) {
          .hero-section {
            padding: 120px 6% 60px;
          }

          .hero-container {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .hero-content {
            text-align: center;
          }

          .hero-role,
          .hero-actions,
          .hero-tech-stack {
            justify-content: center;
          }

          .hero-description {
            margin-left: auto;
            margin-right: auto;
          }

          .hero-name {
            font-size: clamp(55px, 9vw, 76px);
          }

          .hero-visual {
            max-width: 380px;
          }

          .hero-profile-frame {
            width: 72%;
          }
        }

        @media (max-width: 480px) {
          .hero-section {
            padding: 110px 20px 40px;
          }

          .hero-name {
            font-size: 52px;
            letter-spacing: -2.5px;
          }

          .hero-role {
            font-size: 19px;
          }

          .hero-actions {
            gap: 10px;
          }

          .hero-primary-btn,
          .hero-secondary-btn {
            padding: 0 16px;
            min-height: 48px;
            font-size: 13px;
          }

          .hero-card-icon {
            width: 32px;
            height: 32px;
          }

          .hero-float-card strong {
            font-size: 12px;
          }

          .hero-float-card small {
            font-size: 10px;
          }

          .hero-visual {
            max-width: 310px;
          }
          
          .hero-profile-frame {
            width: 70%;
            padding: 4px;
          }

          .hero-float-card {
            gap: 6px;
            padding: 8px 10px;
            border-radius: 12px;
          }

          .hero-card-ai {
            top: 0;
          }

          .hero-card-icon {
            width: 28px;
            height: 28px;
          }

          .hero-card-icon svg {
            width: 17px;
            height: 17px;
          }

          .hero-float-card strong {
            font-size: 11px;
          }

          .hero-float-card small {
            font-size: 9px;
          }

          .hero-card-code {
            left: 0;
            top: 68%;
          }

          .hero-card-ml {
            bottom: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-section *,
          .hero-section *::before,
          .hero-section *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>
    </section>
  );
}