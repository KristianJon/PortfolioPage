export function Footer() {
  return (
    <footer style={{
      padding: "3rem",
      borderTop: "1px solid rgba(255,255,255,0.07)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}>
      <span style={{
        fontFamily: "'DM Serif Display', serif",
        color: "rgba(255,255,255,0.2)",
        fontSize: "0.9rem",
      }}>Built with curiosity ✦</span>
      <span style={{
        fontFamily: "'DM Sans', sans-serif",
        color: "rgba(255,255,255,0.18)",
        fontSize: "0.8rem",
        letterSpacing: "0.04em",
      }}>© 2026</span>
    </footer>
  );
}
