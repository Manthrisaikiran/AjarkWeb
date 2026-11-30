
import { useEffect, useRef, useState } from "react";
import { reduced, useReveal } from "./hooks";
import Preloader from "./components/Preloader";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Partner from "./components/Partner";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import Events from "./components/Events";
import Learn from "./components/Learn";
import Projects from "./components/Projects";
import Proof from "./components/Proof";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const SECTIONS = ["top", "about", "services", "learn", "projects", "events", "contact"];

export default function App() {
  const [theme, setTheme] = useState(() => (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"));
  const [active, setActive] = useState("top");
  const bar = useRef(null), glow = useRef(null);

  useEffect(() => { document.documentElement.classList.add("js"); }, []);
  useEffect(() => { document.documentElement.setAttribute("data-theme", theme); }, [theme]);
  useReveal();

  // scroll progress bar, cursor glow, magnetic buttons
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    };
    const onMove = (e) => {
      glow.current.style.left = e.clientX + "px";
      glow.current.style.top = e.clientY + "px";
      const b = e.target.closest?.(".btn");
      if (b && !reduced() && matchMedia("(hover:hover)").matches) {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      }
    };
    const onOut = (e) => { const b = e.target.closest?.(".btn"); if (b) b.style.transform = ""; };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointermove", onMove);
    addEventListener("pointerout", onOut);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("pointermove", onMove); removeEventListener("pointerout", onOut); };
  }, []);

  // highlight the nav link of the section in view
  useEffect(() => {
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) setActive(x.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" });
    SECTIONS.forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Preloader />
      <div className="bar" ref={bar} />
      <div className="glow" ref={glow} />
      <Header active={active} theme={theme} onTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <main id="top">
        <Hero />
        <About />
        <Partner />
        <Marquee />
        <Services />
        <Learn />
        <Projects />
        <Events />
        <Proof />
        <Contact />
      </main>
      <Footer />
      <a className="wa" href="https://wa.me/919030320411?text=Hi%20Ajark%20team" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">💬</a>
    </>
  );
}
