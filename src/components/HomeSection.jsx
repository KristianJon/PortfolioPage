import { useEffect, useState } from "react";

export function HomeSection({ onNav }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: "0 3rem",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `
          linear-gradient(rgba(96,165,250,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(96,165,250,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
      }} />
      <div style={{
        position: "absolute", top: "20%", right: "8%",
        width: "420px", height: "420px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(96,165,250,0.13) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        maxWidth: "760px",
        transform: visible ? "translateY(0)" : "translateY(32px)",
        opacity: visible ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.22,1,0.36,1)",
      }}>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.8rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#60a5fa",
          marginBottom: "1.5rem",
        }}>Student · Developer · Designer</p>
        <h1 style={{
          fontFamily: "'DM Serif Display', Georgia, serif",
          fontSize: "clamp(3rem, 8vw, 6rem)",
          fontWeight: 400,
          lineHeight: 1.0,
          color: "#fff",
          margin: "0 0 1.5rem",
          letterSpacing: "-0.03em",
        }}>
          Building things<br />
          <em style={{ color: "#93c5fd", fontStyle: "italic" }}>that matter.</em>
        </h1>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "1.125rem",
          lineHeight: 1.75,
          color: "rgba(255,255,255,0.5)",
          maxWidth: "500px",
          marginBottom: "3rem",
        }}>
          Computer science student with a love for clean systems, thoughtful design,
          and the occasional ill-advised side project at 2 am.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button onClick={() => onNav("Projects")} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.875rem",
            fontWeight: 500,
            padding: "0.75rem 2rem",
            background: "#3b82f6",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            letterSpacing: "0.04em",
            transition: "background 0.2s",
          }}>View Projects</button>
          <button onClick={() => onNav("About")} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.875rem",
            fontWeight: 400,
            padding: "0.75rem 2rem",
            background: "transparent",
            color: "rgba(255,255,255,0.6)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "4px",
            cursor: "pointer",
            letterSpacing: "0.04em",
            transition: "all 0.2s",
          }}>About Me</button>
        </div>
      </div>
      <div style={{
        position: "absolute", bottom: "3rem", right: "3rem",
        fontFamily: "'DM Serif Display', serif",
        fontSize: "7rem",
        color: "rgba(255,255,255,0.025)",
        lineHeight: 1,
        pointerEvents: "none",
        userSelect: "none",
      }}>✦</div>
    </section>
  );
}
