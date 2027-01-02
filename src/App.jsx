import { useEffect, useRef } from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Nav from "./components/Nav.jsx";
import Dock, { placeIndex } from "./components/Dock.jsx";
import { IrisProvider } from "./components/Iris.jsx";
import { useGame } from "./game.jsx";
import { Safe } from "./load.jsx";
import { preload, Home, About, Skills, Experience, Projects, ProjectPage, Portfolio, Resume, Services, Contact, NotFound } from "./pages.jsx";

// Pages slide the way the mini-me runs: forward along the path goes left, back goes right.
const slide = { from: (d) => ({ opacity: 0, x: d * 70 }), rest: { opacity: 1, x: 0 }, to: (d) => ({ opacity: 0, x: d * -70 }) };

export default function App() {
  const loc = useLocation(), { mark, say } = useGame();
  const prev = useRef({ path: loc.pathname, dir: 1 });
  if (prev.current.path !== loc.pathname) {
    const a = placeIndex(prev.current.path), b = placeIndex(loc.pathname);
    prev.current = { path: loc.pathname, dir: b < a ? -1 : 1 };
  }
  const dir = prev.current.dir;
  useEffect(() => {
    const i = placeIndex(loc.pathname);
    if (i >= 0) mark("tour", String(i));
    if (/^\/projects\/./.test(loc.pathname)) mark("case");
  }, [loc.pathname, mark]);
  useEffect(() => { // fetch a page as soon as the visitor shows interest in its link
    const hint = (e) => { const a = e.target.closest?.('a[href^="/"]'); if (a) preload(new URL(a.href).pathname); };
    const off = () => say("You've gone offline. Look around, I'll keep what I can working.", "think"), on = () => say("We're back online.", "cheer");
    addEventListener("pointerover", hint, { passive: true }); addEventListener("pointerdown", hint, { passive: true }); addEventListener("focusin", hint);
    addEventListener("offline", off); addEventListener("online", on);
    return () => { removeEventListener("pointerover", hint); removeEventListener("pointerdown", hint); removeEventListener("focusin", hint); removeEventListener("offline", off); removeEventListener("online", on); };
  }, [say]);
  const home = loc.pathname === "/";
  return (
    <IrisProvider>
      <Safe fallback={null}><Nav /></Safe>
      <AnimatePresence mode="wait" custom={dir} initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: "instant" })}>
        <motion.main key={loc.pathname} className={home ? "home" : "wrap page"} custom={dir} variants={slide} initial="from" animate="rest" exit="to" transition={{ duration: 0.32, ease: [0.3, 0.7, 0.2, 1] }}>
          <Routes location={loc}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <footer>
        <div className="wrap fl"><span>© 2026 Muhammad Arslan Jaffer, Rawalpindi, Pakistan</span>
          <span><Link to="/services">Request services</Link><Link to="/resume">Resume</Link><Link to="/contact">Contact</Link></span></div>
      </footer>
      <Safe fallback={null}><Dock /></Safe>
    </IrisProvider>
  );
}
