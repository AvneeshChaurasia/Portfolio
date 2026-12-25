import React, { useState } from "react";

export const SLIDES_DATA = [
  { id: "hero", label: "01 / HOME" },
  { id: "about", label: "02 / ABOUT" },
  { id: "education", label: "03 / EDUCATION" },
  { id: "projects", label: "04 / PROJECTS" },
  { id: "skills", label: "05 / SKILLS" },
  { id: "contact", label: "06 / CONTACT" },
];

// ================= NAV DOTS =================
export function NavDots({ active, onDotClick }) {
  const [hovered, setHovered] = useState(null);

  return (
    <nav
      aria-label="Section navigation"
      style={{
        position: "fixed",
        right: "1.8rem",
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
        zIndex: 200,
      }}
    >
      {SLIDES_DATA.map((slide, index) => (
        <button
          key={slide.id}
          title={slide.label}
          aria-label={`Go to ${slide.label}`}
          aria-current={
            active === index ? "location" : undefined
          }
          onClick={() => onDotClick(slide.id)}
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            border: "none",
            padding: 0,
            cursor: "pointer",

            background:
              active === index || hovered === index
                ? "var(--accent, #a78bfa)"
                : "var(--muted, #64748b)",

            transform:
              active === index
                ? "scale(1.6)"
                : hovered === index
                ? "scale(1.4)"
                : "scale(1)",

            boxShadow:
              active === index
                ? "0 0 12px var(--accent, #a78bfa)"
                : "none",

            transition:
              "background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
          }}
        />
      ))}
    </nav>
  );
}

// ================= SLIDE COUNTER =================
export function SlideCounter({ current }) {
  return (
    <div
      style={{
        position: "fixed",
        left: "2rem",
        bottom: "2rem",
        fontFamily: "var(--mono, monospace)",
        fontSize: "0.7rem",
        color: "var(--muted, #64748b)",
        letterSpacing: "0.1em",
        zIndex: 200,
      }}
    >
      <span style={{ color: "var(--accent, #a78bfa)" }}>
        {String(current + 1).padStart(2, "0")}
      </span>

      {" / "}

      {String(SLIDES_DATA.length).padStart(2, "0")}
    </div>
  );
}

// ================= SLIDE LABEL =================
export function SlideLabel({ current }) {
  return (
    <div
      style={{
        position: "fixed",
        top: "1.4rem",
        left: "50%",
        transform: "translateX(-50%)",
        fontFamily: "var(--mono, monospace)",
        fontSize: "0.55rem",
        color: "var(--muted, #94a3b8)",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        zIndex: 200,
        border: "1px solid rgba(167, 139, 250, 0.2)",
        borderRadius: "4px",
        padding: "0.3rem 0.8rem",
        background: "rgba(10, 10, 25, 0.75)",
        backdropFilter: "blur(10px)",
        pointerEvents: "none",
      }}
    >
      {SLIDES_DATA[current]?.label}
    </div>
  );
}