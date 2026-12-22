import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Arcvex from "./components/Arcvex";
import Projects from "./components/Projects";
import About from "./components/About";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import Background from "./components/Background";
import "./styles/globals.css";

// All section IDs in scroll order
const SECTION_IDS = ["hero", "arcvex", "projects", "about", "blog", "contact"];

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id));

    const onScroll = () => {
      let current = "hero";
      sections.forEach((s) => {
        if (s && window.scrollY >= s.offsetTop - 120) current = s.id;
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 50);
    }

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const href = typeof window !== "undefined" ? window.location.href : "";
  if (href.includes("only=arcvex")) {
    return (
      <>
        <Cursor />
        <Navbar activeSection="arcvex" scrollTo={scrollTo} />
        <main>
          <Arcvex />
        </main>
      </>
    );
  }
  if (href.includes("only=blog")) {
    return (
      <>
        <Cursor />
        <Background />
        <Navbar activeSection="blog" scrollTo={scrollTo} />
        <main style={{ paddingTop: "88px" }}>
          <Blog />
        </main>
      </>
    );
  }
  if (href.includes("only=contact")) {
    return (
      <>
        <Cursor />
        <Background />
        <Navbar activeSection="contact" scrollTo={scrollTo} />
        <main style={{ paddingTop: "88px" }}>
          <Contact />
        </main>
      </>
    );
  }

  return (
    <>
      <Cursor />
      <Background />
      <Navbar activeSection={activeSection} scrollTo={scrollTo} />
      <main>
        <Hero scrollTo={scrollTo} />
        <Arcvex />
        <Projects />
        <About />
        <Blog />
        <Contact />
      </main>
    </>
  );
}
