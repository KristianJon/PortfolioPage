import { PROJECTS } from "../data/portfolioData";
import { useInView } from "../hooks/useInView";
import { ProjectCard } from "./ProjectCard.jsx";

export function ProjectsSection() {
  const [ref, inView] = useInView();

  return (
    <section style={{ padding: "8rem 3rem", minHeight: "100vh" }}>
      <div ref={ref} style={{
        maxWidth: "1100px",
        margin: "0 auto",
      }}>
        <div style={{
          marginBottom: "4rem",
          transform: inView ? "translateY(0)" : "translateY(30px)",
          opacity: inView ? 1 : 0,
          transition: "all 0.8s cubic-bezier(0.22,1,0.36,1)",
        }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.75rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#60a5fa",
            marginBottom: "1.25rem",
          }}>Selected Work</p>
          <h2 style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: "clamp(2rem,4vw,3.25rem)",
            fontWeight: 400,
            lineHeight: 1.1,
            color: "#fff",
            letterSpacing: "-0.02em",
            margin: 0,
          }}>Things I've built.</h2>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1.5rem",
        }}>
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
