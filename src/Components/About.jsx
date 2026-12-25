import {
  GraduationCap,
  BrainCircuit,
  Code2,
  Sparkles,
  Target,
  Layers3,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

const highlights = [
  {
    icon: BrainCircuit,
    title: "Machine Learning",
    description: "Predictive models and data-driven solutions.",
  },
  {
    icon: Sparkles,
    title: "Generative AI",
    description: "Intelligent applications and AI-powered workflows.",
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description: "Connecting ML models with interactive web apps.",
  },
];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        {/* SECTION HEADING */}
        <div className="about-heading">
          <div className="about-label">
            <span className="about-label-line"></span>
            ABOUT ME
          </div>

          <h2>
            My Journey in <span>AI & ML</span>
          </h2>

          <p>
            A little about my background, interests and
            the kind of technology I want to build.
          </p>
        </div>

        {/* MAIN ABOUT CONTENT */}
        <div className="about-main">

          {/* LEFT: INTRODUCTION */}
          <div className="about-intro">

            <h3>From curiosity to intelligent solutions.</h3>

            <p>
              I'm Avneesh Chaurasia, an engineering student
              specializing in Artificial Intelligence and
              Machine Learning, with a strong interest in
              building practical, real-world AI applications.
            </p>

            <p>
              My approach combines machine learning, data science
              and software development. I've worked on an Air Quality
              Index (AQI) prediction system and an AI Agents-based
              construction safety and risk assessment platform,
              transforming data into interactive applications and
              actionable insights.
            </p>

            <p>
              I'm currently exploring AI agents, intelligent
              automation and scalable AI applications while
              strengthening my Python and development skills.
            </p>

            <div className="about-location">
              <MapPin size={18} />
              <span>Mumbai, India</span>
            </div>

            <a href="#projects" className="about-project-link">
              Explore My Projects
              <ArrowUpRight size={18} />
            </a>

          </div>

          {/* RIGHT: PROFILE CARDS */}
          <div className="about-profile">

            <div className="about-profile-top">
              <div className="about-profile-icon">
                <Layers3 size={30} />
              </div>

              <div>
                <small>PROFILE OVERVIEW</small>
                <h3>AI & ML Developer</h3>
              </div>
            </div>

            <div className="about-profile-divider"></div>

            <div className="about-profile-row">
              <div className="about-row-icon">
                <GraduationCap size={23} />
              </div>

              <div>
                <small>Education</small>
                <strong>Engineering in AI & ML</strong>
              </div>
            </div>

            <div className="about-profile-row">
              <div className="about-row-icon">
                <BrainCircuit size={23} />
              </div>

              <div>
                <small>Core Focus</small>
                <strong>Machine Learning & Gen AI</strong>
              </div>
            </div>

            <div className="about-profile-row">
              <div className="about-row-icon">
                <Code2 size={23} />
              </div>

              <div>
                <small>Development Stack</small>
                <strong>Python, Flask & React</strong>
              </div>
            </div>

            <div className="about-profile-row">
              <div className="about-row-icon">
                <Target size={23} />
              </div>

              <div>
                <small>Career Direction</small>
                <strong>AI/ML Engineering</strong>
              </div>
            </div>

          </div>
        </div>

        {/* CORE INTEREST CARDS */}
        <div className="about-highlights">
          {highlights.map(({ icon: Icon, title, description }) => (
            <article className="about-highlight-card" key={title}>
              <div className="about-highlight-icon">
                <Icon size={25} strokeWidth={1.8} />
              </div>

              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

      </div>

      {/* ABOUT SECTION CSS */}
      <style>{`
        .about-section {
          position: relative;
          width: 100%;
          padding: 100px 6%;
          box-sizing: border-box;
          color: #102A56;
          font-family: 'Plus Jakarta Sans', sans-serif;
          scroll-margin-top: 70px;
        }

        .about-container {
          max-width: 1250px;
          margin: 0 auto;
        }

        /* SECTION HEADING */

        .about-heading {
          text-align: center;
          margin-bottom: 55px;
        }

        .about-label {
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

        .about-label-line {
          width: 20px;
          height: 2px;
          border-radius: 4px;
          background: #2563EB;
        }

        .about-heading h2 {
          margin: 20px 0 12px;
          font-size: clamp(36px, 4.5vw, 62px);
          line-height: 1.15;
          font-weight: 800;
          letter-spacing: -2px;
          color: #102A56;
        }

        .about-heading h2 span {
          background: linear-gradient(
            120deg, #2563EB, #0891B2
          );
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .about-heading > p {
          margin: 0 auto;
          max-width: 580px;
          color: #526987;
          font-size: 17px;
          line-height: 1.7;
        }

        /* TWO COLUMN LAYOUT */

        .about-main {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 55px;
          align-items: center;
        }

        /* INTRODUCTION */

        .about-intro h3 {
          margin: 0 0 20px;
          font-size: clamp(26px, 2.8vw, 38px);
          font-weight: 750;
          letter-spacing: -1.2px;
          line-height: 1.25;
          color: #102A56;
        }

        .about-intro p {
          margin: 0 0 17px;
          color: #33496C;
          font-size: 16px;
          line-height: 1.85;
        }

        .about-location {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #526987;
          font-size: 14px;
          font-weight: 600;
          margin: 22px 0;
        }

        .about-location svg {
          color: #2563EB;
        }

        .about-project-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #1D4ED8;
          font-weight: 700;
          font-size: 15px;
          text-decoration: none;
          transition: gap 0.25s ease;
        }

        .about-project-link:hover {
          gap: 15px;
        }

        /* PROFILE OVERVIEW CARD */

        .about-profile {
          padding: 30px;
          border-radius: 28px;
          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.92),
            rgba(231, 241, 255, 0.75)
          );
          border: 1px solid rgba(255, 255, 255, 0.95);
          box-shadow:
            0 18px 45px rgba(37, 99, 235, 0.10),
            0 3px 10px rgba(16, 42, 86, 0.04);
          backdrop-filter: blur(16px);
          box-sizing: border-box;
        }

        .about-profile-top {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .about-profile-icon {
          width: 58px;
          height: 58px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: linear-gradient(135deg, #2563EB, #1D4ED8);
          color: white;
          box-shadow: 0 6px 16px rgba(37, 99, 235, 0.25);
        }

        .about-profile-top small {
          color: #2563EB;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .about-profile-top h3 {
          margin: 5px 0 0;
          font-size: 24px;
          font-weight: 800;
          letter-spacing: -0.8px;
        }

        .about-profile-divider {
          height: 1px;
          background: rgba(37, 99, 235, 0.15);
          margin: 23px 0;
        }

        .about-profile-row {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-top: 20px;
        }

        .about-row-icon {
          width: 43px;
          height: 43px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          background: #DFEBFF;
          color: #2563EB;
        }

        .about-profile-row small {
          display: block;
          margin-bottom: 4px;
          color: #526987;
          font-size: 13px;
        }

        .about-profile-row strong {
          display: block;
          color: #102A56;
          font-size: 15px;
          font-weight: 700;
          line-height: 1.4;
        }

        /* HIGHLIGHT CARDS */

        .about-highlights {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          margin-top: 55px;
        }

        .about-highlight-card {
          padding: 25px;
          border-radius: 22px;
          background: rgba(255, 255, 255, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.95);
          box-shadow: 0 8px 22px rgba(37, 99, 235, 0.06);
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .about-highlight-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 14px 30px rgba(37, 99, 235, 0.13);
        }

        .about-highlight-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border-radius: 15px;
          background: #DFEBFF;
          color: #2563EB;
        }

        .about-highlight-card h3 {
          margin: 18px 0 8px;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .about-highlight-card p {
          margin: 0;
          color: #526987;
          font-size: 15px;
          line-height: 1.65;
        }

        /* RESPONSIVE DESIGN */

        @media (max-width: 850px) {
          .about-section {
            padding: 75px 6%;
          }

          .about-main {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .about-highlights {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .about-section {
            padding: 60px 20px;
          }

          .about-heading {
            margin-bottom: 32px;
          }

          .about-heading h2 {
            letter-spacing: -1.5px;
          }

          .about-heading > p {
            font-size: 15px;
          }

          .about-intro p {
            font-size: 15px;
          }

          .about-profile {
            padding: 22px;
          }

          .about-profile-top h3 {
            font-size: 20px;
          }

          .about-highlights {
            grid-template-columns: 1fr;
            gap: 14px;
            margin-top: 30px;
          }

          .about-highlight-card {
            padding: 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-highlight-card,
          .about-project-link {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}