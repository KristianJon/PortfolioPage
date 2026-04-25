import { SKILLS } from "../data/portfolioData";
import { useInView } from "../hooks/useInView";

export function AboutSection() {
  const [ref, inView] = useInView();

  return (
    <section ref={ref} style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "8rem 3rem",
      position: "relative",
    }}>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(180deg, transparent, rgba(59,130,246,0.03) 50%, transparent)",
      }} />
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "6rem",
        maxWidth: "1100px",
        margin: "0 auto",
        width: "100%",
        transform: inView ? "translateY(0)" : "translateY(40px)",
        opacity: inView ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.22,1,0.36,1)",
      }}>
        <div>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.75rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#60a5fa",
            marginBottom: "1.25rem",
          }}>About</p>
          <h2 style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: "clamp(2rem,4vw,3.25rem)",
            fontWeight: 400,
            lineHeight: 1.1,
            color: "#fff",
            marginBottom: "2rem",
            letterSpacing: "-0.02em",
          }}>Curious by nature,<br />precise by practice.</h2>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1rem",
            lineHeight: 1.85,
            color: "rgba(255,255,255,0.5)",
            marginBottom: "1.25rem",
          }}>
            I'm a third-year Computer Science student with a passion for building
            software that lives at the intersection of engineering and design. I care
            deeply about how things work under the hood — and how they feel on the surface.
          </p>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1rem",
            lineHeight: 1.85,
            color: "rgba(255,255,255,0.5)",
            marginBottom: "2.5rem",
          }}>
            When I'm not in the lab, you'll find me sketching interface ideas,
            reading about type design, or trying to understand why my Go program
            allocates so much heap memory.
          </p>
          <div style={{
            display: "flex",
            gap: "0.75rem",
            alignItems: "center",
            flexWrap: "wrap",
          }}>
            {["CV →", "GitHub →", "LinkedIn →"].map((link) => (
              <a key={link} href="#" style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.8rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                color: "#93c5fd",
                textDecoration: "none",
                padding: "0.5rem 1rem",
                border: "1px solid rgba(96,165,250,0.25)",
                borderRadius: "3px",
                transition: "all 0.2s",
              }}>{link}</a>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.3)",
              marginBottom: "1.25rem",
            }}>Skills & Tools</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {SKILLS.map((skill) => (
                <span key={skill} style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.8rem",
                  padding: "0.4rem 0.9rem",
                  background: "rgba(96,165,250,0.08)",
                  border: "1px solid rgba(96,165,250,0.18)",
                  borderRadius: "2px",
                  color: "rgba(255,255,255,0.65)",
                  letterSpacing: "0.02em",
                }}>{skill}</span>
              ))}
            </div>
          </div>
          <div style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            paddingTop: "2rem",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1.5rem",
          }}>
            {[
              { num: "3rd", label: "Year of Study" },
              { num: "12+", label: "Projects Completed" },
              { num: "4", label: "Research Papers Read (this week)" },
              { num: "∞", label: "Cups of Coffee" },
            ].map(({ num, label }) => (
              <div key={label}>
                <div style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "2.5rem",
                  color: "#fff",
                  lineHeight: 1,
                  marginBottom: "0.4rem",
                }}>{num}</div>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.8rem",
                  color: "rgba(255,255,255,0.35)",
                  lineHeight: 1.4,
                }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
