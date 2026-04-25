import { useEffect, useRef, useState } from "react";
import { AboutSection } from "../components/AboutSection";
import { Footer } from "../components/Footer";
import { HomeSection } from "../components/HomeSection";
import { Navbar } from "../components/Navbar";
import { ProjectsSection } from "../components/ProjectsSection";

export default function PortfolioPage() {
  const [active, setActive] = useState("Home");
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);

  const sectionRefs = {
    Home: homeRef,
    About: aboutRef,
    Projects: projectsRef,
  };

  const onNav = (section) => {
    setActive(section);
    sectionRefs[section].current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.section;
            if (id) setActive(id);
          }
        });
      },
      { threshold: 0.35 }
    );

    Object.entries(sectionRefs).forEach(([key, ref]) => {
      if (ref.current) {
        ref.current.dataset.section = key;
        observer.observe(ref.current);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          background: #08080c;
          color: #fff;
          -webkit-font-smoothing: antialiased;
        }
        #root {
            width: 100%;
            min-height: 100%;
            margin: 0;
        }
        #root {
            max-width: none;
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #08080c; }
        ::-webkit-scrollbar-thumb { background: rgba(96,165,250,0.25); border-radius: 3px; }
        button:hover { opacity: 0.85; }
        a:hover { opacity: 0.75; }
      `}</style>
      <Navbar active={active} onNav={onNav} />
      <div ref={homeRef}><HomeSection onNav={onNav} /></div>
      <div ref={aboutRef}><AboutSection /></div>
      <div ref={projectsRef}><ProjectsSection /></div>
      <Footer />
    </>
  );
}
