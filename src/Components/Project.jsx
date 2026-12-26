import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Github,
  ExternalLink,
  MapPinned,
  Wind,
  Layers3,
  ShieldCheck,
} from "lucide-react";

const projects = [
  {
    title: "Air Quality Prediction System",
    category: "Predictive Analytics",
    description:
      "A machine learning application that uses environmental data and regression techniques to predict air quality and provide meaningful insights into pollution levels.",
    technologies: [
      "Python",
      "Machine Learning",
      "Regression",
      "Data Analysis",
    ],
    image: "/projects/air-quality.png",
    github: "https://github.com/AvneeshChaurasia/Data-driven-Air-Quality-Impact-On-Respiratory-Disease",
    demo: "https://data-driven-air-quality-impact-on-r.vercel.app/",
    icon: Wind,
    theme: "air",
  },
  {
    title: "Agentic AI Safety Monitoring and Construction Risk Analytics",
    category: "AI Agents",
    description:
      "An agentic AI-powered construction safety platform that analyzes site inspection images, detects PPE violations, assesses hazards and risks, and generates structured safety, compliance, and insurance reports through specialized AI agents.",
    technologies: [
      "Python",
      "Agentic AI",
      "Computer Vision",
      "React",
      "FastAPI",
    ],
    image: "/projects/agentic-ai-safety.png",
    github: "https://github.com/AvneeshChaurasia/Agentic-AI-for-Safety-Monitoring-with-Construction-Risk-Analytics",
    // demo: "https://agentic-ai-for-safety-monitoring-wi.vercel.app/",
    icon: ShieldCheck,
    theme: "accident",
  },
];

export default function Project() {
  const [current, setCurrent] = useState(0);
  const [failedImages, setFailedImages] = useState({});

  const total = projects.length;

  const previous = () => {
    setCurrent((prev) => (prev - 1 + total) % total);
  };

  const next = () => {
    setCurrent((prev) => (prev + 1) % total);
  };

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">

        {/* SECTION HEADING */}
        <div className="projects-heading">
          <div className="projects-label">
            <span></span>
            PORTFOLIO
          </div>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            A selection of real-world applications built
            using AI, machine learning and development.
          </p>
        </div>

        {/* PROJECT SLIDER */}
        <div
          className="projects-slider"
          role="region"
          aria-label="Featured projects"
          aria-roledescription="carousel"
        >
          <div className="projects-viewport">
            <div
              className="projects-track"
              style={{
                transform: `translateX(-${current * 100}%)`,
              }}
            >
              {projects.map((project, index) => {
                const Icon = project.icon || Layers3;
                const isActive = current === index;

                return (
                  <article
                    className="project-slide"
                    key={project.title}
                    aria-hidden={!isActive}
                    aria-label={`${index + 1} of ${total}`}
                    aria-roledescription="slide"
                  >
                    <div className="project-card">

                      {/* PROJECT PREVIEW */}
                      <div
                        className={`project-preview ${project.theme || ""}`}
                      >
                        {project.image &&
                        !failedImages[project.image] ? (
                          <img
                            src={project.image}
                            alt={`${project.title} application preview`}
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [project.image]: true,
                              }))
                            }
                          />
                        ) : (
                          <div className="project-placeholder">
                            <div className="project-grid-bg"></div>

                            <div className="project-orbit orbit-one"></div>
                            <div className="project-orbit orbit-two"></div>

                            <div className="project-placeholder-icon">
                              <Icon
                                size={70}
                                strokeWidth={1.3}
                              />
                            </div>

                            <span className="project-placeholder-text">
                              {project.category}
                            </span>
                          </div>
                        )}

                        <div className="project-number">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                      </div>

                      {/* PROJECT DETAILS */}
                      <div className="project-details">
                        <div className="project-category">
                          <span></span>
                          {project.category}
                        </div>

                        <h3>{project.title}</h3>

                        <p className="project-description">
                          {project.description}
                        </p>

                        <div className="project-tech">
                          {project.technologies.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>

                        {(project.github || project.demo) && (
                          <div className="project-actions">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                tabIndex={isActive ? 0 : -1}
                                className="project-github"
                              >
                                <Github size={18} />
                                GitHub
                              </a>
                            )}

                            {project.demo && (
                              <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                tabIndex={isActive ? 0 : -1}
                                className="project-demo"
                              >
                                Live Demo
                                <ExternalLink size={17} />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* SLIDER CONTROLS */}
          {total > 1 && (
            <div className="project-controls">
              <button
                className="project-arrow"
                onClick={previous}
                aria-label="Previous project"
              >
                <ChevronLeft size={23} />
              </button>

              <div className="project-dots">
                {projects.map((project, index) => (
                  <button
                    key={project.title}
                    className={`project-dot ${
                      current === index ? "active" : ""
                    }`}
                    onClick={() => setCurrent(index)}
                    aria-label={`Show project ${index + 1}: ${project.title}`}
                    aria-current={
                      current === index ? "true" : undefined
                    }
                  />
                ))}
              </div>

              <button
                className="project-arrow"
                onClick={next}
                aria-label="Next project"
              >
                <ChevronRight size={23} />
              </button>
            </div>
          )}

          <div className="project-count" aria-live="polite">
            {String(current + 1).padStart(2, "0")}
            {" / "}
            {String(total).padStart(2, "0")}
          </div>
        </div>
      </div>

      {/* INTERNAL CSS */}
      <style>{`
        .projects-section {
          width: 100%;
          padding: 100px 6%;
          box-sizing: border-box;
          scroll-margin-top: 70px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #102A56;
        }

        .projects-container {
          max-width: 1250px;
          margin: 0 auto;
        }

        /* SECTION HEADING */

        .projects-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .projects-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 16px;
          border: 1px solid rgba(37, 99, 235, 0.2);
          border-radius: 50px;
          background: rgba(255, 255, 255, 0.65);
          color: #1D4ED8;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .projects-label span {
          width: 20px;
          height: 2px;
          background: #2563EB;
          border-radius: 4px;
        }

        .projects-heading h2 {
          margin: 20px 0 12px;
          font-size: clamp(36px, 4.5vw, 62px);
          line-height: 1.15;
          font-weight: 800;
          letter-spacing: -2px;
        }

        .projects-heading h2 span {
          background: linear-gradient(120deg, #2563EB, #0891B2);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .projects-heading p {
          max-width: 600px;
          margin: 0 auto;
          color: #526987;
          font-size: 17px;
          line-height: 1.7;
        }

        /* SLIDER */

        .projects-viewport {
          overflow: hidden;
          border-radius: 30px;
        }

        .projects-track {
          display: flex;
          align-items: stretch;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .project-slide {
          flex: 0 0 100%;
          min-width: 0;
          box-sizing: border-box;
          padding: 2px;
        }

        /* MAIN PROJECT CARD */

        .project-card {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: stretch;
          gap: 32px;
          height: 100%;
          padding: 24px;
          box-sizing: border-box;
          border-radius: 28px;
          border: 1px solid rgba(255, 255, 255, 0.95);
          background: rgba(255, 255, 255, 0.78);
          backdrop-filter: blur(16px);
          box-shadow:
            0 16px 35px rgba(37, 99, 235, 0.09),
            0 3px 8px rgba(16, 42, 86, 0.04);
        }

        /* PROJECT IMAGE */

        .project-preview {
          position: relative;
          overflow: hidden;
          min-height: 350px;
          border-radius: 20px;
          background: #102A56;
        }

        .project-preview img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .project-card:hover .project-preview img {
          transform: scale(1.035);
        }

        .project-number {
          position: absolute;
          top: 18px;
          left: 18px;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border-radius: 13px;
          background: rgba(255, 255, 255, 0.9);
          color: #102A56;
          font-size: 15px;
          font-weight: 800;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        /* FALLBACK VISUAL WHEN NO SCREENSHOT EXISTS */

        .project-placeholder {
          position: absolute;
          inset: 0;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 22px;
          background:
            radial-gradient(circle at 50% 45%,
              #3979D9, transparent 58%),
            linear-gradient(145deg, #102A56, #07162E);
        }

        .project-preview.air .project-placeholder {
          background:
            radial-gradient(circle at 50% 45%,
              #38B6C7, transparent 60%),
            linear-gradient(145deg, #164E63, #102A56);
        }

        .project-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px);
          background-size: 28px 28px;
          transform: perspective(500px) rotateX(15deg) scale(1.2);
        }

        .project-orbit {
          position: absolute;
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 50%;
          pointer-events: none;
        }

        .orbit-one {
          width: 180px;
          height: 180px;
        }

        .orbit-two {
          width: 250px;
          height: 250px;
          border-style: dashed;
        }

        .project-placeholder-icon {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 112px;
          height: 112px;
          border-radius: 30px;
          background: rgba(255, 255, 255, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.35);
          backdrop-filter: blur(12px);
          color: white;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
        }

        .project-placeholder-text {
          position: relative;
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 1px;
        }

        /* PROJECT INFORMATION */

        .project-details {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          padding: 16px 12px;
          min-width: 0;
        }

        .project-category {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #1D4ED8;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .project-category span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #2563EB;
        }

        .project-details h3 {
          margin: 16px 0;
          font-size: clamp(26px, 2.7vw, 38px);
          line-height: 1.2;
          letter-spacing: -1.3px;
          font-weight: 800;
          color: #102A56;
        }

        .project-description {
          margin: 0;
          color: #33496C;
          font-size: 16px;
          line-height: 1.75;
        }

        /* TECHNOLOGY BADGES */

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 22px;
        }

        .project-tech span {
          padding: 7px 12px;
          border-radius: 8px;
          background: #E5EFFF;
          border: 1px solid #D2E2FF;
          color: #1D4ED8;
          font-size: 12px;
          font-weight: 600;
        }

        /* PROJECT LINKS */

        .project-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 26px;
        }

        .project-github,
        .project-demo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 12px 18px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: transform 0.2s ease;
        }

        .project-github {
          background: #102A56;
          color: white;
        }

        .project-demo {
          background: #2563EB;
          color: white;
        }

        .project-github:hover,
        .project-demo:hover {
          transform: translateY(-3px);
        }

        /* SLIDER CONTROLS */

        .project-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 22px;
          margin-top: 28px;
        }

        .project-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          padding: 0;
          border: 1px solid #C8DAF8;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.85);
          color: #102A56;
          cursor: pointer;
          transition:
            background 0.2s ease,
            color 0.2s ease,
            transform 0.2s ease;
        }

        .project-arrow:hover {
          background: #2563EB;
          color: #FFFFFF;
          transform: scale(1.06);
        }

        .project-dots {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .project-dot {
          position: relative;
          width: 12px;
          height: 24px;
          padding: 0;
          border: none;
          background: transparent;
          cursor: pointer;
          transition: width 0.25s ease;
        }

        .project-dot::after {
          content: "";
          position: absolute;
          top: 8px;
          left: 0;
          width: 100%;
          height: 8px;
          border-radius: 10px;
          background: #A8C4F2;
        }

        .project-dot.active {
          width: 28px;
        }

        .project-dot.active::after {
          background: #2563EB;
        }

        .project-count {
          text-align: center;
          margin-top: 10px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1px;
          color: #526987;
        }

        .projects-section button:focus-visible,
        .projects-section a:focus-visible {
          outline: 3px solid #2563EB;
          outline-offset: 4px;
        }

        /* TABLET */

        @media (max-width: 850px) {
          .projects-section {
            padding: 75px 6%;
          }

          .project-card {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .project-preview {
            min-height: 280px;
          }

          .project-details {
            padding: 16px 8px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .projects-section {
            padding: 60px 20px;
          }

          .projects-heading {
            margin-bottom: 28px;
          }

          .projects-heading p {
            font-size: 15px;
          }

          .project-card {
            padding: 14px;
            border-radius: 22px;
          }

          .project-preview {
            min-height: 210px;
            border-radius: 16px;
          }

          .project-details h3 {
            font-size: 25px;
          }

          .project-description {
            font-size: 15px;
          }

          .project-controls {
            gap: 16px;
          }

          .project-arrow {
            width: 42px;
            height: 42px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .projects-section *,
          .projects-section *::before,
          .projects-section *::after {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}