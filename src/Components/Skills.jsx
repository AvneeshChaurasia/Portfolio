import React from "react";

import {
  BrainCircuit,
  Code2,
  PanelsTopLeft,
  Database,
  Wrench,
  Sparkles,
} from "lucide-react";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    description: "Intelligent systems and predictive analytics",
    skills: [
      "Machine Learning",
      "Random Forest",
      "Data Preprocessing",
      "Generative AI",
      "AI Agents",
      "Computer Vision",
    ],
  },
  {
    title: "Programming Languages",
    icon: Code2,
    description: "Languages for building intelligent applications",
    skills: [
      "Python",
      "JavaScript",
      "SQL",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Web Development",
    icon: PanelsTopLeft,
    description: "Full-stack application development",
    skills: [
      "React",
      "Flask",
      "FastAPI",
      "Tailwind CSS",
      "REST APIs",
      "Leaflet",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    description: "Data storage and management",
    skills: [
      "PostgreSQL",
      "SQL",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    description: "Development and experimentation tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Google Colab",
      "Jupyter Notebook",
      "Linux",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">

      <div className="skills-container">

        {/* Section Heading */}
        <div className="skills-heading">

          <div className="skills-eyebrow">
            <Sparkles size={16} />
            <span>MY SKILLS</span>
          </div>

          <h2>
            Technical <span>Expertise</span>
          </h2>

          <p>
            A collection of technologies, frameworks and tools
            I use to build intelligent, real-world applications.
          </p>

        </div>

        {/* Skill Categories */}
        <div className="skills-grid">

          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <article
                className="skills-card"
                key={category.title}
                style={{ "--skill-index": index }}
              >

                <div className="skills-card-header">

                  <div className="skills-icon">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <div className="skills-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                </div>

                <h3>{category.title}</h3>

                <p className="skills-description">
                  {category.description}
                </p>

                <div className="skills-tags">

                  {category.skills.map((skill) => (
                    <span
                      className="skill-tag"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </article>
            );
          })}

        </div>

      </div>

      {/* COMPONENT CSS */}
      <style>{`

        .skills-section {
          position: relative;
          padding: 100px 24px;
          background:
            radial-gradient(
              circle at 10% 15%,
              rgba(147, 197, 253, 0.25),
              transparent 35%
            ),
            radial-gradient(
              circle at 90% 80%,
              rgba(191, 219, 254, 0.35),
              transparent 35%
            ),
            linear-gradient(
              135deg,
              #f8fbff 0%,
              #edf5ff 50%,
              #f8fbff 100%
            );

          scroll-margin-top: 80px;
          overflow: hidden;
        }

        .skills-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* SECTION HEADING */

        .skills-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 55px;
        }

        .skills-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 18px;
          border: 1px solid #bfdbfe;
          border-radius: 50px;
          background: #e8f1ff;
          color: #2563eb;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 18px;
        }

        .skills-heading h2 {
          margin: 0;
          font-size: clamp(36px, 5vw, 58px);
          font-weight: 800;
          letter-spacing: -2px;
          line-height: 1.15;
          color: #102a56;
        }

        .skills-heading h2 span {
          color: #2563eb;
        }

        .skills-heading p {
          font-size: 16px;
          line-height: 1.8;
          color: #526582;
          margin: 18px auto 0;
          max-width: 600px;
        }

        /* CATEGORY GRID */

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        /* CATEGORY CARD */

        .skills-card {
          position: relative;
          padding: 26px;
          border-radius: 22px;
          background: rgba(255, 255, 255, 0.85);
          border: 1px solid #d5e4fa;

          box-shadow:
            0 6px 22px rgba(37, 99, 235, 0.05);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            border-color 0.3s ease;

          animation: skillsFadeUp 0.6s ease both;
          animation-delay:
            calc(var(--skill-index) * 0.08s);
        }

        .skills-card:hover {
          transform: translateY(-7px);
          border-color: #93b9ff;

          box-shadow:
            0 15px 35px rgba(37, 99, 235, 0.13);
        }

        .skills-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 22px;
        }

        .skills-icon {
          display: flex;
          align-items: center;
          justify-content: center;

          width: 54px;
          height: 54px;

          border-radius: 16px;

          background: linear-gradient(
            135deg,
            #e0edff,
            #c7dcff
          );

          color: #2563eb;

          transition:
            transform 0.3s ease,
            background 0.3s ease;
        }

        .skills-card:hover .skills-icon {
          transform: scale(1.08) rotate(-5deg);
          background: #2563eb;
          color: white;
        }

        .skills-card-number {
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 1px;
          color: #a6bad8;
        }

        .skills-card h3 {
          font-size: 21px;
          font-weight: 700;
          color: #102a56;
          margin: 0 0 8px;
          line-height: 1.35;
        }

        .skills-description {
          font-size: 14px;
          color: #64748b;
          line-height: 1.6;
          margin: 0 0 20px;
        }

        /* TECHNOLOGY TAGS */

        .skills-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .skill-tag {
          display: inline-flex;
          align-items: center;

          padding: 8px 13px;
          border-radius: 9px;

          background: #edf4ff;
          border: 1px solid #d6e5ff;

          color: #24549a;
          font-size: 13px;
          font-weight: 600;

          transition:
            background 0.2s ease,
            color 0.2s ease,
            transform 0.2s ease;
        }

        .skill-tag:hover {
          background: #2563eb;
          border-color: #2563eb;
          color: white;
          transform: translateY(-2px);
        }

        /* ANIMATION */

        @keyframes skillsFadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* TABLET */

        @media (max-width: 1000px) {

          .skills-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));
          }

        }

        /* MOBILE */

        @media (max-width: 650px) {

          .skills-section {
            padding: 75px 18px;
          }

          .skills-heading {
            margin-bottom: 32px;
          }

          .skills-heading h2 {
            letter-spacing: -1px;
          }

          .skills-heading p {
            font-size: 14px;
          }

          .skills-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .skills-card {
            padding: 22px;
          }

        }

        @media (prefers-reduced-motion: reduce) {

          .skills-card {
            animation: none;
          }

          .skills-card,
          .skills-icon,
          .skill-tag {
            transition: none;
          }

        }

      `}</style>

    </section>
  );
};

export default Skills;