import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../data/portfolioData";

export function Navbar({ active, onNav }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 3rem",
      height: "64px",
      background: scrolled ? "rgba(8,8,12,0.88)" : "transparent",
      backdropFilter: scrolled ? "blur(18px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.3)" : "1px solid rgba(255,255,255,0.0)",
      transition: "all 0.4s ease",
    }}>
      <div style={{
        fontFamily: "'DM Serif Display', Georgia, serif",
        fontSize: "1.25rem",
        color: "#fff",
        letterSpacing: "-0.01em",
        cursor: "pointer",
      }} onClick={() => onNav("Home")}>
        <span style={{ color: "#60a5fa" }}>▸</span> Portfolio Page
      </div>
      <div style={{ display: "flex", gap: "2.5rem" }}>
        {NAV_ITEMS.map((item) => (
          <button key={item} onClick={() => onNav(item)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.875rem",
            fontWeight: 400,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: active === item ? "#fff" : "rgba(255,255,255,0.45)",
            transition: "color 0.25s",
            padding: "0.25rem 0",
            borderBottom: active === item ? "1px solid #60a5fa" : "1px solid transparent",
          }}>{item}</button>
        ))}
      </div>
    </nav>
  );
}
