import React from "react";

import {
  GraduationCap,
  School,
  CalendarDays,
  MapPin,
  BookOpen,
  Award,
} from "lucide-react";

const educationData = [
  {
    degree: "B.E. in Artificial Intelligence & Machine Learning",
    institution: "Mumbai University",
    location: "Mumbai, Maharashtra",
    duration: "2023 – 2027",
    score: "",
    status: "Currently Pursuing",
    current: true,
    subjects: [
      "Machine Learning",
      "Artificial Intelligence",
      "Data Structures",
      "Data Analytics",
      "Database Management",
    ],
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Wilson College",
    location: "Mumbai, Maharashtra",
    duration: "2021 – 2023",
    score: "",
    status: "Completed",
    current: false,
    subjects: [],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Marwari Vidyalaya High School",
    location: "Mumbai, Maharashtra",
    duration: "2020 – 2021",
    score: "",
    status: "Completed",
    current: false,
    subjects: [],
  },
];

const Education = () => {
  const currentDegree = educationData.find((item) => item.current);

  const previousEducation = educationData.filter(
    (item) => !item.current
  );

  return (
    <section id="education" className="edu-section">
      <div className="edu-container">

        {/* SECTION HEADING */}
        <div className="edu-heading">
          <div className="edu-eyebrow">
            <GraduationCap size={17} />
            <span>EDUCATION</span>
          </div>

          <h2>
            Academic <span>Journey</span>
          </h2>

          <p>
            My academic background, from foundational learning
            to engineering in Artificial Intelligence and
            Machine Learning.
          </p>
        </div>

        {/* FEATURED ENGINEERING DEGREE */}
        {currentDegree && (
          <article className="edu-featured-card">

            <div className="edu-featured-top">
              <div className="edu-featured-icon">
                <GraduationCap size={30} strokeWidth={1.8} />
              </div>

              <span className="edu-current-status">
                <span className="edu-status-dot" />
                {currentDegree.status}
              </span>
            </div>

            <h3 className="edu-featured-title">
              {currentDegree.degree}
            </h3>

            {currentDegree.institution && (
              <div className="edu-institution">
                <School size={19} />
                <span>{currentDegree.institution}</span>
              </div>
            )}

            <div className="edu-featured-meta">
              <span>
                <MapPin size={16} />
                {currentDegree.location}
              </span>

              <span>
                <CalendarDays size={16} />
                {currentDegree.duration}
              </span>

              {currentDegree.score && (
                <span>
                  <Award size={16} />
                  {currentDegree.score}
                </span>
              )}
            </div>

            {/* COURSEWORK */}
            {currentDegree.subjects.length > 0 && (
              <div className="edu-coursework">
                <div className="edu-coursework-title">
                  <BookOpen size={18} />
                  Relevant Coursework
                </div>

                <div className="edu-tags">
                  {currentDegree.subjects.map((subject) => (
                    <span key={subject}>{subject}</span>
                  ))}
                </div>
              </div>
            )}

          </article>
        )}

        {/* PREVIOUS EDUCATION */}
        <div className="edu-previous-grid">

          {previousEducation.map((item) => (
            <article
              key={item.degree}
              className="edu-compact-card"
            >

              <div className="edu-compact-top">
                <div className="edu-compact-icon">
                  <School size={23} />
                </div>

                <span className="edu-completed-status">
                  {item.status}
                </span>
              </div>

              <h3>{item.degree}</h3>

              {item.institution && (
                <div className="edu-compact-institution">
                  {item.institution}
                </div>
              )}

              <div className="edu-compact-meta">
                <span>
                  <MapPin size={15} />
                  {item.location}
                </span>

                <span>
                  <CalendarDays size={15} />
                  {item.duration}
                </span>

                {item.score && (
                  <span>
                    <Award size={15} />
                    {item.score}
                  </span>
                )}
              </div>

            </article>
          ))}

        </div>

      </div>

      <style>{`

        /* =========================
           EDUCATION SECTION
        ========================= */

        .edu-section {
          position: relative;
          width: 100%;
          padding: 100px 24px;
          box-sizing: border-box;

          background:
            radial-gradient(
              circle at 90% 10%,
              rgba(147, 197, 253, 0.25),
              transparent 35%
            ),
            linear-gradient(135deg, #f8fbff, #eaf3ff);

          font-family: 'Plus Jakarta Sans', sans-serif;
          scroll-margin-top: 80px;
          overflow: hidden;
        }

        .edu-section *,
        .edu-section *::before,
        .edu-section *::after {
          box-sizing: border-box;
        }

        .edu-container {
          width: 100%;
          max-width: 1050px;
          margin: 0 auto;
        }

        /* =========================
           SECTION HEADING
        ========================= */

        .edu-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 45px;
        }

        .edu-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;

          padding: 9px 18px;
          margin-bottom: 18px;
          border-radius: 50px;

          border: 1px solid #bfdbfe;
          background: #e8f1ff;

          color: #2563eb;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .edu-heading h2 {
          font-size: clamp(36px, 5vw, 58px);
          font-weight: 800;
          letter-spacing: -2px;
          line-height: 1.15;
          color: #102a56;
          margin: 0;
        }

        .edu-heading h2 span {
          color: #2563eb;
        }

        .edu-heading p {
          color: #526582;
          font-size: 16px;
          line-height: 1.8;
          margin: 18px auto 0;
        }

        /* =========================
           FEATURED DEGREE CARD
        ========================= */

        .edu-featured-card {
          position: relative;
          padding: 34px;
          border-radius: 26px;

          background: linear-gradient(
            135deg,
            #ffffff 0%,
            #f2f7ff 65%,
            #e5efff 100%
          );

          border: 1px solid #a9c7ff;
          border-top: 4px solid #2563eb;

          box-shadow:
            0 12px 35px rgba(37, 99, 235, 0.08);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .edu-featured-card:hover {
          transform: translateY(-4px);
          box-shadow:
            0 18px 40px rgba(37, 99, 235, 0.13);
        }

        .edu-featured-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 22px;
        }

        .edu-featured-icon {
          width: 60px;
          height: 60px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 18px;
          color: #ffffff;

          background: linear-gradient(
            135deg,
            #2563eb,
            #1d4ed8
          );

          box-shadow:
            0 8px 20px rgba(37, 99, 235, 0.25);
        }

        .edu-current-status {
          display: inline-flex;
          align-items: center;
          gap: 9px;

          padding: 8px 14px;
          border-radius: 50px;

          background: #e3eeff;
          border: 1px solid #c7dcff;

          color: #1d4ed8;
          font-size: 13px;
          font-weight: 600;
        }

        .edu-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #2563eb;

          box-shadow:
            0 0 0 3px rgba(37, 99, 235, 0.15);
        }

        .edu-featured-title {
          margin: 0 0 14px;
          color: #102a56;

          font-size: clamp(23px, 3vw, 32px);
          font-weight: 750;
          line-height: 1.35;
          letter-spacing: -0.7px;
        }

        .edu-institution {
          display: flex;
          align-items: center;
          gap: 9px;

          color: #2563eb;
          font-size: 18px;
          font-weight: 600;
        }

        .edu-featured-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 22px;

          margin-top: 18px;
          color: #64748b;
          font-size: 14px;
        }

        .edu-featured-meta span,
        .edu-compact-meta span {
          display: inline-flex;
          align-items: center;
          gap: 7px;
        }

        /* =========================
           RELEVANT COURSEWORK
        ========================= */

        .edu-coursework {
          margin-top: 25px;
          padding-top: 22px;
          border-top: 1px solid #d5e3f7;
        }

        .edu-coursework-title {
          display: flex;
          align-items: center;
          gap: 9px;

          color: #102a56;
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 14px;
        }

        .edu-coursework-title svg {
          color: #2563eb;
        }

        .edu-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .edu-tags span {
          padding: 8px 13px;
          border-radius: 9px;

          background: #eaf2ff;
          border: 1px solid #d2e2ff;

          color: #24549a;
          font-size: 13px;
          font-weight: 500;
        }

        /* =========================
           PREVIOUS EDUCATION GRID
        ========================= */

        .edu-previous-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
          margin-top: 22px;
        }

        .edu-compact-card {
          padding: 26px;
          border-radius: 22px;

          background: rgba(255, 255, 255, 0.9);
          border: 1px solid #d5e4fa;

          box-shadow:
            0 6px 22px rgba(37, 99, 235, 0.05);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            border-color 0.3s ease;
        }

        .edu-compact-card:hover {
          transform: translateY(-5px);
          border-color: #93b9ff;

          box-shadow:
            0 12px 30px rgba(37, 99, 235, 0.12);
        }

        .edu-compact-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 18px;
        }

        .edu-compact-icon {
          width: 46px;
          height: 46px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 14px;
          background: #e4efff;
          color: #2563eb;
        }

        .edu-completed-status {
          padding: 6px 12px;
          border-radius: 50px;

          background: #f0f5fc;
          color: #526582;

          font-size: 12px;
          font-weight: 600;
        }

        .edu-compact-card h3 {
          color: #102a56;
          font-size: clamp(19px, 2vw, 23px);
          font-weight: 700;
          line-height: 1.4;
          margin: 0;
        }

        .edu-compact-institution {
          margin-top: 8px;
          color: #2563eb;
          font-size: 16px;
          font-weight: 600;
        }

        .edu-compact-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;

          margin-top: 16px;
          color: #64748b;
          font-size: 14px;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 850px) {
          .edu-section {
            padding: 85px 24px;
          }

          .edu-featured-card {
            padding: 28px;
          }

          .edu-compact-card {
            padding: 22px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 650px) {
          .edu-section {
            padding: 75px 16px;
          }

          .edu-heading {
            margin-bottom: 30px;
          }

          .edu-heading h2 {
            letter-spacing: -1px;
          }

          .edu-heading p {
            font-size: 15px;
          }

          .edu-featured-card {
            padding: 22px;
            border-radius: 20px;
          }

          .edu-featured-icon {
            width: 48px;
            height: 48px;
            border-radius: 14px;
          }

          .edu-featured-icon svg {
            width: 25px;
            height: 25px;
          }

          .edu-featured-meta {
            gap: 12px;
          }

          .edu-institution {
            font-size: 16px;
          }

          .edu-previous-grid {
            grid-template-columns: 1fr;
            gap: 16px;
            margin-top: 16px;
          }

          .edu-compact-card {
            padding: 20px;
            border-radius: 18px;
          }

          .edu-tags span {
            font-size: 12px;
            padding: 7px 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .edu-featured-card,
          .edu-compact-card {
            transition: none;
          }

          .edu-featured-card:hover,
          .edu-compact-card:hover {
            transform: none;
          }
        }

      `}</style>
    </section>
  );
};

export default Education;