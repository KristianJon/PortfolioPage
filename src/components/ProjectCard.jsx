import { useState } from "react";
import { useInView } from "../hooks/useInView";

export function ProjectCard({ project, index }) {
  const [ref, inView] = useInView(0.1);
  const [hovered, setHovered] = useState(false);

  return (
    <div ref={ref} style={{
      transform: inView ? "translateY(0)" : "translateY(48px)",
      opacity: inView ? 1 : 0,
      transition: `all 0.7s cubic-bezier(0.22,1,0.36,1) ${index * 80}ms`,
    }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
          border: `1px solid ${hovered ? `${project.color}40` : "rgba(255,255,255,0.07)"}`,
          borderRadius: "8px",
          overflow: "hidden",
          transition: "all 0.35s ease",
          cursor: "pointer",
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
        }}
      >
        <div style={{
          height: "160px",
          background: `linear-gradient(135deg, ${project.color}18 0%, ${project.color}08 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderBottom: `1px solid ${project.color}20`,
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: `
              linear-gradient(${project.color}12 1px, transparent 1px),
              linear-gradient(90deg, ${project.color}12 1px, transparent 1px)
            `,
            backgroundSize: "30px 30px",
          }} />
          <span style={{
            fontSize: "4rem",
            color: project.color,
            opacity: hovered ? 1 : 0.6,
            transition: "all 0.35s ease",
            transform: hovered ? "scale(1.1)" : "scale(1)",
            position: "relative",
            zIndex: 1,
            fontFamily: "monospace",
          }}>{project.icon}</span>
        </div>
        <div style={{ padding: "1.5rem" }}>
          <h3 style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: "1.2rem",
            fontWeight: 400,
            color: "#fff",
            margin: "0 0 0.6rem",
            letterSpacing: "-0.01em",
          }}>{project.title}</h3>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.875rem",
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.45)",
            margin: "0 0 1.25rem",
          }}>{project.description}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {project.keywords.map((keyword) => (
              <span key={keyword} style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.7rem",
                padding: "0.25rem 0.6rem",
                background: `${project.color}14`,
                border: `1px solid ${project.color}30`,
                borderRadius: "2px",
                color: project.color,
                letterSpacing: "0.04em",
                fontWeight: 500,
              }}>{keyword}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
